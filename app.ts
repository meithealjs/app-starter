import { defineApp } from '@meitheal/manifest';

/** App identity and access. Add capabilities and grants when the app needs them. */
export const app = defineApp({
  id: 'my-app',
  name: 'My App',
  version: '0.1.0',
  sdk: '^0.0.0',
  requires: [],
  grants: [],
  entryPoints: { backend: 'backend.ts', migrations: [] }
});

export default app;
