# Meitheal app starter

An empty Meitheal app. Use this repository as a GitHub template, then change the `id` and `name` in `app.ts`. It contains no demo records, handlers, or pages.

## Requirements

- Node `>=24.16.0 <25`
- pnpm `>=9.15.0 <10`
- A Meitheal workspace and runner from the [latest release](https://github.com/William-McGonagle/meitheal/releases/latest)

The current `@meitheal/*` packages are release packs rather than registry packages. Download the SDK packs, then install:

```bash
pnpm bootstrap
pnpm install
pnpm typecheck
```

The bootstrap script downloads the nine SDK packs from release `v0.0.2` into `.platform/packs/`; it does not execute downloaded code. Review the [release assets](https://github.com/William-McGonagle/meitheal/releases/tag/v0.0.2) if you want to pin or change the release. The packs are not committed to your app repository.

Edit `app.ts` to set your app ID and name. From your Meitheal workspace, link the app with `meitheal app link /path/to/this-app --trust`, then run `meitheal dev`. Add features under `schemas/`, `functions/`, `routes/`, `events/`, or `workflows/` when you need them.

See the [guides](https://github.com/meithealjs/docs/tree/main/content/guides) for the app model and development flow.
