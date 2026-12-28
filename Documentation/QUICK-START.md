# Quick Start

1. Start Paper 26.2 with `Nexus-Core.jar` and desired add-ons.
2. Check health:
   ```
   /nexus status
   /nexus diagnose
   ```
3. Generate and validate a ready-to-play 4-team arena automatically:
   ```
   /nexus setup auto sky_citadel 2026
   /nexus arena inspect sky_citadel
   /nexus intelligence fairness
   ```
4. Simulate a full match lifecycle:
   ```
   /nexus match simulate sky_citadel
   ```
5. Open the in-game Admin GUI:
   ```
   /nexus admin
   ```
