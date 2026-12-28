# Configuration Reference

All 14 YAML files live under `plugins/BedWarsNexus/`:
`config.yml`, `database.yml`, `messages.yml`, `permissions.yml`, `arenas.yml`, `generators.yml`, `shops.yml`, `matchmaking.yml`, `ranked.yml`, `security.yml`, `performance.yml`, `addons.yml`, `network.yml`, `web.yml`.

## Environment Variable Substitution
Any string value supports `${ENV_VAR}` or `${ENV_VAR:default}`:
```yaml
mysql:
  password: "${NEXUS_DB_PASSWORD:}"
```

## Localization
- `lang/en.yml` (English)
- `lang/bn.yml` (Bengali / বাংলা)
- Add custom `lang/<code>.yml` files using MiniMessage formatting.
