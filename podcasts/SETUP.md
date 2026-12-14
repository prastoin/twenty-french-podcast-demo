# Setup

Use Node.js from `.nvmrc` and Yarn 4. The CLI is a dev dependency of this app, so run it as `yarn twenty`:

```bash
yarn install
```

Connect to your existing Twenty workspace, or start a server using the [local-server guide](https://docs.twenty.com/developers/extend/apps/getting-started/local-server):

```bash
yarn twenty auth login --url https://your-workspace.twenty.com --name dev
yarn twenty app apply --create
yarn twenty app dev
```

The first apply registers and installs your app. Dev watches and syncs later source changes. `twenty app init` does not authenticate, start containers, or install the app.

## Validation

- `yarn lint`, lint the project.
- `yarn typecheck`, check source and test types.
- `yarn test:unit`, run unit tests.
- `yarn test`, run integration tests against a disposable workspace configured with `TWENTY_API_URL` and `TWENTY_API_KEY`.

Integration tests install and uninstall the app. Set `TWENTY_CLI` to `node_modules/.bin/twenty`, or install the CLI globally.
