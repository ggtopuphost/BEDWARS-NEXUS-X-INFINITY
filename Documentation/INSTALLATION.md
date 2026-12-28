# Installation Guide

## Prerequisites
- **Paper 26.2** (`26.2.build.135-stable` or newer 26.2 stable build)
- **Java 25** (OpenJDK 25 / Eclipse Temurin 25)
- Optional: MySQL 8+/MariaDB 11+, Redis 7+, Velocity 4.4.1, Docker (for Web Dashboard)

## Standalone Paper Server
1. Copy `dist/Nexus-Core.jar` into `<server>/plugins/`.
2. Copy desired add-on JARs from `dist/Nexus-Addons/` into `<server>/plugins/BedWarsNexus/addons/`.
3. Start the server once to generate all 14 configuration files and `lang/en.yml`, `lang/bn.yml`.
4. Verify boot with `/nexus status` and `/nexus diagnose`.

Or run `./scripts/install-local.sh /path/to/server/plugins`.
