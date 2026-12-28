# API Reference

Entry point: `gg.bedwarsnexus.api.NexusAPI.get()`

## Services
- `arenas()` → `ArenaService` (register, clone, reset, enable/disable, maintenance, active-match guard)
- `matches()` → `MatchService` (create, join, leave, start, stop, spectate, records)
- `players()` → `PlayerProfileService` (async load/create, save, history, leaderboards)
- `shops()` → `ShopService` (categories, items, custom `ShopItemProvider`, purchase validation)
- `matchmaking()` → `MatchmakingService` (party/ELO/region queue, match quality, reconnect reservations)
- `addons()` → `AddonService` (list, enable, disable, reload, load order)
- `permissions()` → `PermissionService` (granular permission nodes)
- `storage()` → `StorageService` (SQLite/MySQL/MariaDB persistence, backups, health checks)

## Events (`NexusEvents`)
`MatchStartEvent`, `MatchEndEvent`, `ArenaStateChangeEvent`, `PreBedDestroyEvent` (cancellable), `BedDestroyEvent`, `PlayerKillEvent`, `TeamEliminatedEvent`, `GeneratorSpawnEvent`, `ShopPurchaseEvent`, `PlayerDisconnectEvent`, `PlayerReconnectEvent`, `AntiExploitSignalEvent`.
