# Meomi Forge Studio / 喵米遊戲工坊

The official website for Meomi Forge Studio and NULLSTRIDE / 零域之痕.

Visitors can select English, Traditional Chinese, or Simplified Chinese. Shared links can specify `?lang=en`, `?lang=zh-Hant`, or `?lang=zh-Hans`. When a link has no language parameter, a saved selection takes priority over the regional default. The Netlify Edge Function defaults mainland China to Simplified Chinese, Hong Kong and Taiwan to Traditional Chinese, and other locations to English.

The gameplay gallery contains six actual development screenshots, with an accessible full-size viewer supporting arrow keys and Escape.

## Deployment

The existing Sites project identity is retained in `.openai/hosting.json`. Netlify remains configured to run `npm run build:netlify` and publish `out`.

## Development

Run `npm install`, then `npx next dev` for a local preview. Run `npm run build:netlify` for the static export.
