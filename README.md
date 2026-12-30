# ptero-js — Pterodactyl Panel

A fast, lightweight, single-process **Node.js + TypeScript** edition of **Pterodactyl Panel v1.15.2**. Designed for **Docker VPS hosts, non-systemd Linux containers, and low-spec servers** — with zero PHP, Nginx, Redis, or Wings setup required.

> **Based on:** [Pterodactyl Panel v1.15.2](https://pterodactyl.io) 
> **This edition by MahimOp**,

---

## Key Features

- **Single-Process & Lightweight** — Runs directly with Node.js + Express + WebSocket (`npm start` / PM2). No `systemd`, PHP, Redis, or nested Docker required.
- **Nova interface** — Sidebar layout, card dashboard with block meters, 8 themes (2 light), Ctrl/Cmd+K quick actions, pinned servers, saved console commands and console focus mode. Admins pick the default under Admin → Themes.
- **Auto Java & Tuned Minecraft Performance** — Automatically manages Java **8, 11, 17, 21, 25, and 26**, applies **G1GC + fast-join network flags**, sets balanced `server.properties` defaults, and logs both `container@pterodactyl~` and `container@MahimOp~` console banners.
- **Unlimited Large File Uploads (`.part` Resumable)** — Uploads large files part-by-part without `413` size limits. Dropped connections keep `.part` files in File Manager so you can resume anytime from the `...` menu (manual cancel cleans up automatically).
- **Unlimited (`0`) Resource Mode** — Set RAM, CPU, Disk, Backups, Databases, or Allocations to `0` for `Unlimited` (auto-omits `-Xmx` on launch).
- **SQLite or MySQL/MariaDB** — Works out-of-the-box with zero-config SQLite or scales with MySQL 8+ / MariaDB 10.6+.

---

## Quick Start

Run the interactive installer on Linux / Docker VPS:

Unzip the panel onto your server, then:

```bash
cd ptero-js-main
bash install.sh
```
---

## Supported Software & Java

**Minecraft Software**

| Software | Upstream Source |
|---|---|
| **Paper** & **Folia** | PaperMC API (SHA-256 verified) |
| **Purpur** | PurpurMC API (MD5 verified) |
| **Vanilla** | Mojang Manifest (SHA-1 verified) |
| **Fabric** | Fabric Meta API |
| **Forge** & **NeoForge** | Official `--installServer` |
| **Spigot** | Official `BuildTools.jar` |

**Java Version Mapping**

| Minecraft Version | Java Runtime |
|---|---|
| `1.20.5 – 1.21+` / `26.x` | Java 21 / 25 / 26 |
| `1.18 – 1.20.4` | Java 17 |
| `1.17.x` | Java 16+ |
| `1.8 – 1.16.5` | Java 8 / 11 |

---

## CLI Commands

```bash
npx tsx scripts/cli.ts migrate                               # Run DB migrations
npx tsx scripts/cli.ts seed                                  # Seed default nests, eggs & node
npx tsx scripts/cli.ts create-admin <email> <user> <pass>    # Create or update admin user
npx tsx scripts/cli.ts java-check                            # List detected Java runtimes
npx tsx scripts/cli.ts java-install <8|11|17|21|25>          # Download Temurin Java runtime
npx tsx scripts/cli.ts db-backup                             # Export SQL database backup
npx tsx scripts/cli.ts db-restore <path-to-sql>              # Restore database backup
```

---

## Project Structure

```text
├── backend/     # Express APIs, WebSocket console, SQLite/MySQL DB, Java & file engine
├── frontend/    # Pterodactyl v1.15.2 React SPA & AdminLTE static assets
├── scripts/     # Admin, DB, and Java CLI utilities
├── docs/        # Additional guides (MIGRATION.md, TESTING.md)
├── server.ts    # Main application entry point
└── install.sh   # Interactive Linux/VPS installer & updater
```

More docs: [Migration Guide](docs/MIGRATION.md) · [Testing Guide](docs/TESTING.md)

---

## License & Credits

- **This edition** (Nova interface and themes): **MahimOp**
- Licensed under the [MIT License](LICENSE)
