# Quickstart

## 1. Prepare `.env`

Use OAuth if you want a normal multi-user login flow:

```env
EVERNOTE_CONSUMER_KEY=your_consumer_key
EVERNOTE_CONSUMER_SECRET=your_consumer_secret
EVERNOTE_DEV_TOKEN=
```

Or use a developer token for fast local testing:

```env
EVERNOTE_DEV_TOKEN=your_developer_token
```

## 2. Start the app

```bash
cd D:\Users\wangjun\Documents\Playground\web2evernote
npm.cmd start
```

## 3. Open the browser

Visit `http://localhost:3000`

## 4. What to expect

- If OAuth keys are configured, you will see an `OAuth µÇÂ¼` button.
- If only a developer token is configured, the app will try that token directly.
- You can still test page extraction even before Evernote auth is working.

## 5. If HTTPS requests fail locally

Set this in `.env` only for local troubleshooting:

```env
ALLOW_INSECURE_TLS=true
```

This disables TLS certificate verification in Node, so it should not be used in production.
