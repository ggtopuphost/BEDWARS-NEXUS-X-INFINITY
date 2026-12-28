# Troubleshooting & Known Limitations

## Known Limitations (Transparent Status)
1. **Folia**: Folia region-threading is **not enabled or advertised** because region-scheduled live testing on Folia 26.2 has not been executed.
2. **Physical World Block Rollback**: `ArenaManager.resetArena()` enforces active-match safety guards and snapshot verification hooks; connecting a live chunk/schematic file copier on disk (e.g., SlimeWorldManager or FastAsyncWorldEdit) should be bound via `WorldManagerAddon` for full physical block rollback in production.
3. **Training Bots**: `BotsAddon` provides bounded, rule-based training-only profiles and simulations — not human-level AI or live NMS packet-spoofed fake players.
4. **Live WebSocket Bridge Sync**: The Web Control Center provides authenticated REST APIs and SSE audit updates; live Minecraft server-to-web push telemetry uses `web.yml` token authentication and should be deployed behind TLS/reverse proxy in production.

## Common Issues
- **`Unsupported class file major version 69`**: Build and run with **Java 25** (`JAVA_HOME` pointing to OpenJDK/Temurin 25).
- **Add-on shows `FAILED` or `INCOMPATIBLE`**: Run `/nexus addons` to view the isolated failure reason; Core and active matches remain unaffected.
- **Web dashboard rejects mutating request with `403`**: Include the `X-CSRF-Token` header returned by `/api/auth/login`.
