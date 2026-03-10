# Web2Evernote

A local web app that grabs a web page and tries to save it into Yinxiang using a domestic developer token.

## Current mode

This project now runs in developer-token-only mode.

Required environment variable:

```env
EVERNOTE_DEV_TOKEN=your_yinxiang_developer_token
```

Other common settings:

```env
EVERNOTE_SERVICE_HOST=app.yinxiang.com
EVERNOTE_SANDBOX=false
ALLOW_INSECURE_TLS=false
PORT=3000
SESSION_SECRET=change-this-session-secret
```

## Start

```bash
npm install
npm.cmd start
```

Open [http://localhost:3000](http://localhost:3000).

## What is verified locally

- The server starts normally.
- The web page fetch route works.
- The UI can preview extracted content and build ENML.

## What is still dependent on Yinxiang upstream

- Reading the current account from the developer token
- Listing notebooks
- Creating a note

If these requests fail with `socket hang up`, the issue is likely with the token itself or the upstream compatibility of the old SDK path, not with the local page rendering.
