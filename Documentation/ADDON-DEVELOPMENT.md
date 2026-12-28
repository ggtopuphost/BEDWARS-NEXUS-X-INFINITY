# Add-on Development Guide

See `developer-sdk/src/main/java/gg/bedwarsnexus/sdk/ExampleNexusAddon.java` for a working reference.

1. Depend on `nexus-api` (`compileOnly`).
2. Implement `gg.bedwarsnexus.api.addon.NexusAddon`.
3. Include `src/main/resources/nexus-addon.yml`:
   ```yaml
   id: my-addon
   name: Nexus-MyAddon
   version: "1.0.0"
   api-version: "1.0.0"
   main: com.example.MyAddon
   depends: []
   soft-depends: []
   ```
4. Drop the compiled JAR into `plugins/BedWarsNexus/addons/`.
5. Core automatically isolates exceptions, topologically orders dependencies via Kahn's algorithm, checks API compatibility, and unregisters owner-scoped services/listeners on disable.
