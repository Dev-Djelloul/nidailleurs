const SESSION_COOKIE = "__Host-nid-session";
const DEVELOPMENT_SESSION_COOKIE = "nid-session-dev";
const SESSION_LIFETIME_SECONDS = 60 * 60 * 24 * 14;
const PASSWORD_ITERATIONS = 100_000;
const MAX_REQUEST_BYTES = 8 * 1024 * 1024;
const MAX_SNAPSHOT_BYTES = 8 * 1024 * 1024;
const SNAPSHOT_CHUNK_BYTES = 900_000;
const TURNSTILE_TEST_SECRET = "1x0000000000000000000000000000000AA";

const JSON_HEADERS = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
};

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...JSON_HEADERS, ...headers },
  });
}

function errorResponse(message, status) {
  return jsonResponse({ error: message }, status);
}

function classifyInternalError(error) {
  const cause = error instanceof Error && error.cause instanceof Error ? error.cause : error;
  const message = cause instanceof Error ? cause.message.toLowerCase() : "";
  if (message.includes("pbkdf2") || message.includes("iteration")) return "password_hash";
  if (message.includes("foreign key")) return "d1_foreign_key";
  if (message.includes("unique") || message.includes("constraint")) return "d1_constraint";
  if (message.includes("no such table") || message.includes("no such column")) return "d1_schema";
  if (message.includes("database is locked") || message.includes("database is busy")) return "d1_busy";
  return cause instanceof Error ? cause.name : "unknown";
}

function bytesToBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/g, "");
}

function base64UrlToBytes(value) {
  const base64 = value.replaceAll("-", "+").replaceAll("_", "/");
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function randomBase64Url(byteLength) {
  return bytesToBase64Url(crypto.getRandomValues(new Uint8Array(byteLength)));
}

async function digest(value) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", value));
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const result = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: PASSWORD_ITERATIONS, hash: "SHA-256" },
    key,
    256,
  );
  return new Uint8Array(result);
}

async function passwordMatches(password, account) {
  if (typeof password !== "string" || password.length > 200) return false;
  const actualHash = await hashPassword(password, base64UrlToBytes(account.password_salt));
  return constantTimeEqual(actualHash, base64UrlToBytes(account.password_hash));
}

function constantTimeEqual(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
  return difference === 0;
}

async function readJson(request) {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_REQUEST_BYTES) throw new RangeError("request_too_large");
  if (!request.body) throw new TypeError("invalid_json");
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_REQUEST_BYTES) {
      await reader.cancel();
      throw new RangeError("request_too_large");
    }
    chunks.push(value);
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder().decode(body));
}

function validateSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) return false;
  const allowedRootKeys = new Set(["listings", "calendar", "profile", "trackedResources", "colorTheme", "fontTheme"]);
  if (Object.keys(snapshot).some((key) => !allowedRootKeys.has(key))) return false;
  if (!Array.isArray(snapshot.listings) || !snapshot.calendar || typeof snapshot.calendar !== "object") return false;
  if (!snapshot.profile || typeof snapshot.profile !== "object" || !Array.isArray(snapshot.trackedResources)) return false;
  const allowedProfileKeys = new Set(["firstName", "lastName", "email", "phone", "socialLink", "avatar", "templates"]);
  if (Object.keys(snapshot.profile).some((key) => !allowedProfileKeys.has(key))) return false;
  if (snapshot.listings.length > 1000 || snapshot.trackedResources.length > 1000) return false;
  if (!Array.isArray(snapshot.calendar.events) || snapshot.calendar.events.length > 3000) return false;
  if (!Array.isArray(snapshot.calendar.tasks) || snapshot.calendar.tasks.length > 3000) return false;
  if (!Array.isArray(snapshot.profile.templates) || snapshot.profile.templates.length > 20) return false;
  if (snapshot.profile.avatar?.kind === "image"
    && (typeof snapshot.profile.avatar.value !== "string"
      || !snapshot.profile.avatar.value.startsWith("data:image/")
      || snapshot.profile.avatar.value.length > 250_000)) return false;
  if (!["light", "dark"].includes(snapshot.colorTheme)) return false;
  if (!["tender", "bubbly", "family", "cabin", "chic", "sunny"].includes(snapshot.fontTheme)) return false;
  const serialized = JSON.stringify(snapshot);
  return new TextEncoder().encode(serialized).byteLength <= MAX_SNAPSHOT_BYTES;
}

function splitSnapshot(serialized) {
  const encoder = new TextEncoder();
  const chunks = [];
  let current = "";
  let currentBytes = 0;
  for (const character of serialized) {
    const characterBytes = encoder.encode(character).byteLength;
    if (currentBytes + characterBytes > SNAPSHOT_CHUNK_BYTES && current) {
      chunks.push(current);
      current = "";
      currentBytes = 0;
    }
    current += character;
    currentBytes += characterBytes;
  }
  if (current) chunks.push(current);
  return chunks;
}

function cookieName(request) {
  return new URL(request.url).protocol === "https:" ? SESSION_COOKIE : DEVELOPMENT_SESSION_COOKIE;
}

function sessionCookie(request, token, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  const name = cookieName(request);
  const value = token ? `${name}=${token}; Max-Age=${maxAge}; Path=/; HttpOnly; SameSite=Strict${secure}` : `${name}=; Max-Age=0; Path=/; HttpOnly; SameSite=Strict${secure}`;
  return { "Set-Cookie": value };
}

function readCookie(request, name) {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookie = cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return cookie ? cookie.slice(name.length + 1) : "";
}

function checkOrigin(request) {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === new URL(request.url).origin);
}

async function getAccount(request, env) {
  const token = readCookie(request, cookieName(request));
  if (!token || token.length > 128) return null;
  const tokenHash = bytesToBase64Url(await digest(new TextEncoder().encode(token)));
  const result = await env.DB.prepare(
    `SELECT accounts.id, accounts.email, sessions.session_id
     FROM account_sessions AS sessions
     JOIN account_users AS accounts ON accounts.id = sessions.user_id
     WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
  ).bind(tokenHash, Date.now()).first();
  return result ? { id: result.id, email: result.email, sessionId: result.session_id } : null;
}

async function createSession(env, userId) {
  const token = randomBase64Url(32);
  const sessionId = crypto.randomUUID();
  const tokenHash = bytesToBase64Url(await digest(new TextEncoder().encode(token)));
  const now = Date.now();
  const expiresAt = now + SESSION_LIFETIME_SECONDS * 1000;
  await env.DB.prepare(
    "INSERT INTO account_sessions (token_hash, user_id, created_at, expires_at, session_id) VALUES (?, ?, ?, ?, ?)",
  ).bind(tokenHash, userId, now, expiresAt, sessionId).run();
  return { token, sessionId };
}

async function verifyTurnstile(token, request, env, expectedAction) {
  if (typeof env.TURNSTILE_SECRET !== "string" || !env.TURNSTILE_SECRET) return false;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  let response;
  try {
    response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: request.headers.get("cf-connecting-ip") || "",
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return false;
  }
  if (!response.ok) return false;
  let result;
  try {
    result = await response.json();
  } catch {
    return false;
  }
  const isLocalTest = env.APP_ENV === "development" && env.TURNSTILE_SECRET === TURNSTILE_TEST_SECRET;
  if (result.success !== true) return false;
  if (isLocalTest) return true;
  const expectedHostnames = new Set(
    String(env.TURNSTILE_HOSTNAMES || "").split(",").map((hostname) => hostname.trim()).filter(Boolean),
  );
  return result.action === expectedAction && expectedHostnames.has(result.hostname);
}

async function consumeAuthRateLimit(request, env, scope, limit, windowMilliseconds) {
  const ipAddress = request.headers.get("cf-connecting-ip") || "local";
  const keyHash = bytesToBase64Url(await digest(new TextEncoder().encode(`${scope}:${ipAddress}`)));
  const now = Date.now();
  const windowEndsAt = now + windowMilliseconds;
  await env.DB.prepare("DELETE FROM auth_rate_limits WHERE window_ends_at <= ?").bind(now).run();
  await env.DB.prepare(
    `INSERT INTO auth_rate_limits (key_hash, attempts, window_ends_at) VALUES (?, 1, ?)
     ON CONFLICT(key_hash) DO UPDATE SET
       attempts = CASE WHEN auth_rate_limits.window_ends_at <= ? THEN 1 ELSE auth_rate_limits.attempts + 1 END,
       window_ends_at = CASE WHEN auth_rate_limits.window_ends_at <= ? THEN excluded.window_ends_at ELSE auth_rate_limits.window_ends_at END`,
  ).bind(keyHash, windowEndsAt, now, now).run();
  const row = await env.DB.prepare("SELECT attempts FROM auth_rate_limits WHERE key_hash = ?")
    .bind(keyHash).first();
  return Number(row?.attempts || 0) <= limit;
}

async function currentSnapshot(env, userId) {
  const head = await env.DB.prepare(
    "SELECT revision FROM account_snapshot_heads WHERE user_id = ?",
  ).bind(userId).first();
  if (!head) return { revision: null, data: null };
  const rows = await env.DB.prepare(
    "SELECT payload FROM account_snapshot_chunks WHERE user_id = ? AND revision = ? ORDER BY chunk_index",
  ).bind(userId, head.revision).all();
  const serialized = rows.results.map((row) => row.payload).join("");
  return { revision: head.revision, data: JSON.parse(serialized) };
}

async function snapshotStatements(env, userId, baseRevision, data) {
  if (!validateSnapshot(data)) throw new TypeError("invalid_snapshot");
  const revision = crypto.randomUUID();
  const chunks = splitSnapshot(JSON.stringify(data));
  const statements = chunks.map((payload, index) => env.DB.prepare(
    "INSERT INTO account_snapshot_chunks (user_id, revision, chunk_index, payload) VALUES (?, ?, ?, ?)",
  ).bind(userId, revision, index, payload));
  statements.push(env.DB.prepare(
    `INSERT INTO account_snapshot_heads (user_id, revision, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET revision = excluded.revision, updated_at = excluded.updated_at
     WHERE account_snapshot_heads.revision = ?`,
  ).bind(userId, revision, Date.now(), baseRevision));
  return { revision, statements };
}

async function saveSnapshot(env, userId, baseRevision, data) {
  const { revision, statements } = await snapshotStatements(env, userId, baseRevision, data);
  const results = await env.DB.batch(statements);
  const pointer = results.at(-1);
  if (!pointer?.meta?.changes) {
    await env.DB.prepare("DELETE FROM account_snapshot_chunks WHERE user_id = ? AND revision = ?")
      .bind(userId, revision).run();
    return null;
  }
  await env.DB.prepare("DELETE FROM account_snapshot_chunks WHERE user_id = ? AND revision <> ?")
    .bind(userId, revision).run();
  return revision;
}

async function handleTurnstileConfig(env) {
  return jsonResponse({
    sitekey: typeof env.TURNSTILE_SITEKEY === "string" ? env.TURNSTILE_SITEKEY : "",
    registrationEnabled: Boolean(env.TURNSTILE_SITEKEY && env.TURNSTILE_SECRET),
  });
}

async function handleRegister(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  const body = await readJson(request);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return errorResponse("Vérifie ton adresse e-mail.", 400);
  if (new TextEncoder().encode(password).byteLength < 12 || password.length > 200) return errorResponse("Choisis un mot de passe de 12 à 200 caractères.", 400);
  if (!(await consumeAuthRateLimit(request, env, "signup", 8, 60 * 60 * 1000))) return errorResponse("Trop de tentatives. Réessaie plus tard.", 429);
  if (!(await verifyTurnstile(body.turnstileToken, request, env, "signup"))) return errorResponse("La vérification anti-robot a échoué. Réessaie.", 403);
  if (!validateSnapshot(body.data)) return errorResponse("Les données du carnet sont invalides ou trop volumineuses.", 400);

  const id = crypto.randomUUID();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await hashPassword(password, salt);
  const recoveryCode = randomBase64Url(24);
  const recoveryHash = bytesToBase64Url(await digest(new TextEncoder().encode(recoveryCode)));
  const token = randomBase64Url(32);
  const sessionId = crypto.randomUUID();
  const tokenHash = bytesToBase64Url(await digest(new TextEncoder().encode(token)));
  const now = Date.now();
  const expiresAt = now + SESSION_LIFETIME_SECONDS * 1000;
  const snapshot = await snapshotStatements(env, id, null, body.data);
  const statements = [
    env.DB.prepare(
      "INSERT INTO account_users (id, email, password_salt, password_hash, recovery_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    ).bind(id, email, bytesToBase64Url(salt), bytesToBase64Url(passwordHash), recoveryHash, now),
    ...snapshot.statements.slice(0, -1),
    env.DB.prepare("INSERT INTO account_snapshot_heads (user_id, revision, updated_at) VALUES (?, ?, ?)")
      .bind(id, snapshot.revision, now),
    env.DB.prepare("INSERT INTO account_sessions (token_hash, user_id, created_at, expires_at, session_id) VALUES (?, ?, ?, ?, ?)")
      .bind(tokenHash, id, now, expiresAt, sessionId),
  ];
  try {
    await env.DB.batch(statements);
  } catch (error) {
    const existing = await env.DB.prepare("SELECT id FROM account_users WHERE email = ?").bind(email).first();
    if (existing) return errorResponse("Cette adresse e-mail possède déjà un compte. Connecte-toi.", 409);
    throw new Error("account_creation_failed", { cause: error });
  }
  return jsonResponse(
    { user: { id, email, sessionId }, revision: snapshot.revision, recoveryCode, recoveryCodeShownOnce: true },
    201,
    sessionCookie(request, token, SESSION_LIFETIME_SECONDS),
  );
}

async function handleLogin(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  if (!(await consumeAuthRateLimit(request, env, "login", 12, 15 * 60 * 1000))) return errorResponse("Trop de tentatives. Réessaie dans quelques minutes.", 429);
  const body = await readJson(request);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const account = await env.DB.prepare(
    "SELECT id, email, password_salt, password_hash FROM account_users WHERE email = ?",
  ).bind(email).first();
  if (!account || password.length > 200) return errorResponse("Adresse e-mail ou mot de passe incorrect.", 401);
  if (!(await passwordMatches(password, account))) {
    return errorResponse("Adresse e-mail ou mot de passe incorrect.", 401);
  }
  const session = await createSession(env, account.id);
  await env.DB.prepare("DELETE FROM auth_rate_limits WHERE key_hash = ?")
    .bind(bytesToBase64Url(await digest(new TextEncoder().encode(`login:${request.headers.get("cf-connecting-ip") || "local"}`)))).run();
  return jsonResponse(
    { user: { id: account.id, email: account.email, sessionId: session.sessionId } },
    200,
    sessionCookie(request, session.token, SESSION_LIFETIME_SECONDS),
  );
}

async function handlePasswordChange(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  const user = await getAccount(request, env);
  if (!user) return errorResponse("Connecte-toi pour modifier la sécurité du compte.", 401);
  if (!(await consumeAuthRateLimit(request, env, "password-change", 8, 15 * 60 * 1000))) {
    return errorResponse("Trop de tentatives. Réessaie dans quelques minutes.", 429);
  }
  const body = await readJson(request);
  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
  const confirmation = typeof body.confirmation === "string" ? body.confirmation : "";
  if (new TextEncoder().encode(newPassword).byteLength < 12 || newPassword.length > 200) {
    return errorResponse("Choisis un mot de passe de 12 à 200 caractères.", 400);
  }
  if (newPassword !== confirmation) return errorResponse("Les deux nouveaux mots de passe ne correspondent pas.", 400);
  const account = await env.DB.prepare(
    "SELECT password_salt, password_hash FROM account_users WHERE id = ?",
  ).bind(user.id).first();
  if (!account || !(await passwordMatches(currentPassword, account))) {
    return errorResponse("Le mot de passe actuel est incorrect.", 401);
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await hashPassword(newPassword, salt);
  await env.DB.batch([
    env.DB.prepare("UPDATE account_users SET password_salt = ?, password_hash = ? WHERE id = ?")
      .bind(bytesToBase64Url(salt), bytesToBase64Url(passwordHash), user.id),
    env.DB.prepare("DELETE FROM account_sessions WHERE user_id = ? AND session_id <> ?")
      .bind(user.id, user.sessionId),
  ]);
  return jsonResponse({ ok: true });
}

async function handleRecoveryCodeRotation(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  const user = await getAccount(request, env);
  if (!user) return errorResponse("Connecte-toi pour renouveler ton code de secours.", 401);
  if (!(await consumeAuthRateLimit(request, env, "recovery-rotation", 5, 15 * 60 * 1000))) {
    return errorResponse("Trop de tentatives. Réessaie dans quelques minutes.", 429);
  }
  const body = await readJson(request);
  const password = typeof body.password === "string" ? body.password : "";
  const account = await env.DB.prepare(
    "SELECT password_salt, password_hash FROM account_users WHERE id = ?",
  ).bind(user.id).first();
  if (!account || !(await passwordMatches(password, account))) {
    return errorResponse("Le mot de passe actuel est incorrect.", 401);
  }
  const recoveryCode = randomBase64Url(24);
  const recoveryHash = bytesToBase64Url(await digest(new TextEncoder().encode(recoveryCode)));
  await env.DB.prepare("UPDATE account_users SET recovery_hash = ? WHERE id = ?")
    .bind(recoveryHash, user.id).run();
  return jsonResponse({ recoveryCode, recoveryCodeShownOnce: true });
}

async function handleAccountSessions(request, env) {
  const user = await getAccount(request, env);
  if (!user) return errorResponse("Connecte-toi pour gérer tes sessions.", 401);
  const result = await env.DB.prepare(
    "SELECT session_id, created_at, expires_at FROM account_sessions WHERE user_id = ? AND expires_at > ? ORDER BY created_at DESC",
  ).bind(user.id, Date.now()).all();
  return jsonResponse({
    sessions: result.results.map((session) => ({
      id: session.session_id,
      createdAt: session.created_at,
      expiresAt: session.expires_at,
      current: session.session_id === user.sessionId,
    })),
  });
}

async function handleSessionRevocation(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  const user = await getAccount(request, env);
  if (!user) return errorResponse("Connecte-toi pour gérer tes sessions.", 401);
  const body = await readJson(request);
  const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
  if (!sessionId || sessionId.length > 64) return errorResponse("Session invalide.", 400);
  if (sessionId === user.sessionId) return errorResponse("Utilise le bouton de déconnexion pour fermer cette session.", 400);
  const result = await env.DB.prepare(
    "DELETE FROM account_sessions WHERE user_id = ? AND session_id = ?",
  ).bind(user.id, sessionId).run();
  if (!result.meta?.changes) return errorResponse("Cette session n’existe plus.", 404);
  return jsonResponse({ ok: true });
}

async function handleOtherSessionsRevocation(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  const user = await getAccount(request, env);
  if (!user) return errorResponse("Connecte-toi pour gérer tes sessions.", 401);
  const result = await env.DB.prepare(
    "DELETE FROM account_sessions WHERE user_id = ? AND session_id <> ?",
  ).bind(user.id, user.sessionId).run();
  return jsonResponse({ ok: true, revoked: Number(result.meta?.changes || 0) });
}

async function handleAccountDeletion(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  const user = await getAccount(request, env);
  if (!user) return errorResponse("Connecte-toi pour supprimer ton compte.", 401);
  if (!(await consumeAuthRateLimit(request, env, "account-deletion", 3, 60 * 60 * 1000))) {
    return errorResponse("Trop de tentatives. Réessaie plus tard.", 429);
  }
  const body = await readJson(request);
  const password = typeof body.password === "string" ? body.password : "";
  if (body.confirmation !== "SUPPRIMER") return errorResponse("Tape SUPPRIMER pour confirmer.", 400);
  const account = await env.DB.prepare(
    "SELECT password_salt, password_hash FROM account_users WHERE id = ?",
  ).bind(user.id).first();
  if (!account || !(await passwordMatches(password, account))) {
    return errorResponse("Le mot de passe actuel est incorrect.", 401);
  }
  const result = await env.DB.prepare("DELETE FROM account_users WHERE id = ?").bind(user.id).run();
  if (!result.meta?.changes) return errorResponse("Ce compte n’existe plus.", 404);
  return jsonResponse({ ok: true }, 200, sessionCookie(request, "", 0));
}

async function handlePasswordRecovery(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  if (!(await consumeAuthRateLimit(request, env, "recovery", 5, 15 * 60 * 1000))) return errorResponse("Trop de tentatives. Réessaie plus tard.", 429);
  const body = await readJson(request);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const recoveryCode = typeof body.recoveryCode === "string" ? body.recoveryCode.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !recoveryCode || new TextEncoder().encode(password).byteLength < 12 || password.length > 200) {
    return errorResponse("Vérifie l’adresse, le code de secours et le nouveau mot de passe.", 400);
  }
  const account = await env.DB.prepare("SELECT id, recovery_hash FROM account_users WHERE email = ?")
    .bind(email).first();
  const recoveryHash = bytesToBase64Url(await digest(new TextEncoder().encode(recoveryCode)));
  if (!account || !constantTimeEqual(
    new TextEncoder().encode(recoveryHash),
    new TextEncoder().encode(account.recovery_hash),
  )) return errorResponse("Adresse ou code de secours incorrect.", 400);

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await hashPassword(password, salt);
  const nextRecoveryCode = randomBase64Url(24);
  const nextRecoveryHash = bytesToBase64Url(await digest(new TextEncoder().encode(nextRecoveryCode)));
  await env.DB.batch([
    env.DB.prepare(
      "UPDATE account_users SET password_salt = ?, password_hash = ?, recovery_hash = ? WHERE id = ?",
    ).bind(bytesToBase64Url(salt), bytesToBase64Url(passwordHash), nextRecoveryHash, account.id),
    env.DB.prepare("DELETE FROM account_sessions WHERE user_id = ?").bind(account.id),
  ]);
  return jsonResponse({ ok: true, recoveryCode: nextRecoveryCode, recoveryCodeShownOnce: true });
}

async function handleLogout(request, env) {
  if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
  const token = readCookie(request, cookieName(request));
  if (token) {
    const tokenHash = bytesToBase64Url(await digest(new TextEncoder().encode(token)));
    await env.DB.prepare("DELETE FROM account_sessions WHERE token_hash = ?").bind(tokenHash).run();
  }
  return jsonResponse({ ok: true }, 200, sessionCookie(request, "", 0));
}

async function handleApi(request, env) {
  const { pathname } = new URL(request.url);
  if (request.method === "GET" && pathname === "/api/config") return handleTurnstileConfig(env);
  if (request.method === "POST" && pathname === "/api/auth/register") return handleRegister(request, env);
  if (request.method === "POST" && pathname === "/api/auth/login") return handleLogin(request, env);
  if (request.method === "POST" && pathname === "/api/auth/recover") return handlePasswordRecovery(request, env);
  if (request.method === "POST" && pathname === "/api/auth/change-password") return handlePasswordChange(request, env);
  if (request.method === "POST" && pathname === "/api/auth/recovery/rotate") return handleRecoveryCodeRotation(request, env);
  if (request.method === "GET" && pathname === "/api/auth/sessions") return handleAccountSessions(request, env);
  if (request.method === "POST" && pathname === "/api/auth/sessions/revoke") return handleSessionRevocation(request, env);
  if (request.method === "POST" && pathname === "/api/auth/sessions/revoke-others") return handleOtherSessionsRevocation(request, env);
  if (request.method === "DELETE" && pathname === "/api/auth/account") return handleAccountDeletion(request, env);
  if (request.method === "POST" && pathname === "/api/auth/logout") return handleLogout(request, env);
  if (request.method === "GET" && pathname === "/api/auth/session") {
    const user = await getAccount(request, env);
    return user ? jsonResponse({ user }) : errorResponse("Session absente ou expirée.", 401);
  }
  if (pathname === "/api/sync" && request.method === "GET") {
    const user = await getAccount(request, env);
    if (!user) return errorResponse("Connecte-toi pour accéder à ton carnet synchronisé.", 401);
    return jsonResponse(await currentSnapshot(env, user.id));
  }
  if (pathname === "/api/sync" && request.method === "PUT") {
    if (!checkOrigin(request)) return errorResponse("Requête refusée.", 403);
    const user = await getAccount(request, env);
    if (!user) return errorResponse("Connecte-toi pour synchroniser ton carnet.", 401);
    const body = await readJson(request);
    if (typeof body.baseRevision !== "string" && body.baseRevision !== null) return errorResponse("Version de synchronisation invalide.", 400);
    let revision;
    try {
      revision = await saveSnapshot(env, user.id, body.baseRevision, body.data);
    } catch (error) {
      if (error instanceof TypeError && error.message === "invalid_snapshot") return errorResponse("Les données du carnet sont invalides ou trop volumineuses.", 400);
      throw error;
    }
    if (!revision) return errorResponse("Le carnet a changé sur un autre appareil. Recharge sa version avant de continuer.", 409);
    return jsonResponse({ revision });
  }
  return errorResponse("Route introuvable.", 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    try {
      return await handleApi(request, env);
    } catch (error) {
      console.error(JSON.stringify({
        event: "account_api_error",
        path: url.pathname,
        error: error instanceof RangeError ? error.message : classifyInternalError(error),
      }));
      if (error instanceof RangeError) return errorResponse("La requête est trop volumineuse.", 413);
      if (error instanceof SyntaxError || error instanceof TypeError) return errorResponse("La requête est invalide.", 400);
      return errorResponse("Le service est temporairement indisponible.", 503);
    }
  },
};
