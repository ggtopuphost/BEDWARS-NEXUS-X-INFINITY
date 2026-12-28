# Arena Setup Guide

## Automatic Setup (Procedural)
```
/nexus setup auto <arenaId> [seed]
```
Generates a deterministic floating-island arena validated for team symmetry, fairness, spawn clearance, and generators.

## Scanning Existing Worlds
1. Place `[NEXUS]` marker signs with line 2 set to team name (`SPAWN:RED`, `BED:RED`, `LOBBY`, `SPECTATOR`).
2. Tag shop villagers with scoreboard tag `nexus:shop` and upgrade villagers with `nexus:upgrade`.
3. Stand at arena center and run:
   ```
   /nexus scan <arenaId> 32
   /nexus intelligence topology
   /nexus intelligence fairness
   /nexus intelligence report
   ```
4. Review any warnings or unassigned objects before enabling the arena with `/nexus arena enable <arenaId>`.
