# NidAtlas

NidAtlas is a private, French-language dashboard for keeping a housing search organized across France, Europe and Southeast Asia.

## Run locally

Open `index.html` in a modern browser, or serve this folder over HTTP:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Current features

- Interactive 3D globe with country outlines, regional shortcuts and housing markers.
- Add an accommodation manually from its listing title and full address; the address is geocoded on request through the OpenStreetMap Nominatim service.
- Track rent, listing link, notes, favorites and application/visit status.
- Search and filter the personal list, and export a JSON backup.
- Data is stored in this browser's local storage. It is not synchronized to a server and can be lost if browser storage is cleared; export a backup when needed.

The map globe and country boundaries are loaded from public CDNs. Address lookup sends the address entered in the form to Nominatim. The app does not scrape housing portals or connect to a listings API.

## Cloudflare Pages

This is a static site and can be deployed to Cloudflare Pages without a build command or framework. Connect the GitHub repository, use the repository root as the build directory, leave the build command empty, and publish the root directory. A custom hostname such as `nidatlas.digitalblueskye.com` can be attached in Cloudflare Pages when ready; no domain or DNS changes are made by this project.
