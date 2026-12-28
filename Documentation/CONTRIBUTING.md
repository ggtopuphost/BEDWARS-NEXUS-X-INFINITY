# Contributing to BEDWARS NEXUS X — INFINITY

1. Fork the repository and create a feature branch from `main`.
2. Ensure **Java 25** and **Node.js 22** are installed.
3. Run `./scripts/verify.sh` before opening a pull request.
4. Keep `nexus-core` strictly independent from `:addons:*` modules (`verifyModuleDependencies` enforces this).
5. Avoid placeholder APIs or untested claims. Include JUnit tests for every new service or add-on behavior.
6. Update `CHANGELOG.md` and matching docs in `documentation/`.
