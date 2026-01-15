**Project Name**: ecosystem-tcpdump

**Description**:
---

- This repository contains a configuration and files to start a Node.js application (main file: `ecosystem.config.js`).

- The following README provides instructions for installation, execution, and contributing. Adapt it to suit your project.

**Prerequisites**:
---

- Node.js 14+ installed (Tested on this version)
- A package manager: `pnpm`
- `pm2` for managing the `ecosystem.config.js` process

<!-- --- -->

**Installation**:
---

1. Clone the repository
```bash
git clone <this-repo-url>
cd <path-cloned-folder>
```
2. Install the dependencies (`pnpm` recommended)
```bash
pnpm i
```

3. Run the setup
```
chmod +x setup
./setup $USER
```

---
⚠️ Be careful, this will allow everyone from the pcap group to manipulate network interfaces and read raw packets!

**Launching the application:**

- Starting with PM2 (uses `ecosystem.config.js`):

```bash

# Start with the configuration
pm2 start ecosystem.config.js

# Useful commands
pm2 restart ecosystem.config.js # to restart

pm2 stop ecosystem.config.js # to stop

pm2 status # check status
```

**Useful scripts (examples)**:
- `start`: Starts the application in production
- `dev`: Starts in development mode with reloading
- `test`: Runs the test suite

**Configuration:**

- Configure environment variables: `.env` from `.env.example`
```
cp .env.example .env
```

---
**Source**: [Configure tcpdump to work as non-root](https://web.archive.org/web/20160403142820/http://peternixon.net/news/2012/01/28/configure-tcpdump-work-non-root-user-opensuse-using-file-system-capabilities/)