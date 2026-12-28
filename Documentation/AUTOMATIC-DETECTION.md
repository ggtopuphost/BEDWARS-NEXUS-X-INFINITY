# Automatic Detection (Nexus-Intelligence)

Because Minecraft does not attach semantic team ownership labels to arbitrary map blocks, `ArenaIntelligenceEngine` uses a **hybrid 7-layer strategy**:

1. Structural heuristics (tight AABB bounds, elevated lobby beacon fallback).
2. Configurable block signatures (`DetectionSignatures`).
3. Entity metadata, scoreboard tags (`nexus:shop`, `nexus:upgrade`), and custom names.
4. WorldGuard region hooks (optional external integration point).
5. Explicit admin-provided `[NEXUS]` sign markers (confidence `1.0`).
6. Visual confirmation via `/nexus intelligence report`.
7. Manual overrides in `arenas.yml`.

## Ambiguity Safety Guarantee
If two team beds are equidistant from an iron/gold generator (within 3 blocks), or if a bed material cannot be mapped cleanly, `ArenaIntelligenceEngine` **refuses to silently guess ownership**, marks `unassignedObjects > 0`, and sets `requiresManualReview = true`.
