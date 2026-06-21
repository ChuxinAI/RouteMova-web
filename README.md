# RouteMova Web

Next.js landing and App Store redirect page for RouteMova.

## Development

```bash
npm install
npm run dev
```

The default App Store URL is region-aware and uses RouteMova's iOS app id:

```bash
https://apps.apple.com/{region}/app/6781229176
```

Override it with `NEXT_PUBLIC_APP_STORE_URL_TEMPLATE` if the App Store URL format changes. Use `{region}` where the visitor region should be inserted, for example:

```bash
NEXT_PUBLIC_APP_STORE_URL_TEMPLATE="https://apps.apple.com/{region}/app/6781229176"
```
