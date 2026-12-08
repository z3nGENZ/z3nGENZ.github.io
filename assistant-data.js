// assistant-data.js — verified portfolio knowledge for the assistant.
// Every fact here comes from Keshav's real projects and pages.
// Nothing is generated or guessed.
window.ASSISTANT_DATA = {
  owner: {
    name: "Keshav Kumar",
    alias: "Deva / z3nGENZ",
    identity: "Student Developer — Linux Systems, Android Internals & DevOps Tooling",
    location: "Bihar, India",
    school: "Delhi Public School, Bihar — Class 12 (PCM), graduating 2027",
    email: "z3nxyron@gmail.com",
    github: "https://github.com/z3nGENZ",
    lookingFor: "Internships (software, Android, Linux or DevOps), mentorship from systems engineers, and collaborations on open-source tooling and infrastructure."
  },

  projects: [
    {
      id: "anlr",
      name: "ANLR — Android Native Linux Runtime",
      version: "v0.3.0",
      status: "Active — v0.3.0 released",
      categories: ["android", "linux", "rust"],
      stack: ["Rust", "Kotlin", "C", "JNI", "Android NDK", "PRoot", "Debian"],
      repo: "https://github.com/z3nGENZ/Android-Native-Linux-Runtime",
      live: "",
      summary: "Runs a complete Debian 13 ARM64 environment on stock Android, rootless.",
      detail: "A Rust runtime core manages the rootless PRoot engine, a Kotlin app provides an in-app rootfs catalog with SHA-256-verified downloads, and a C/JNI layer (openpty) plus a hand-written xterm terminal emulator make interactive shells, apt and full-screen terminal programs work on the phone. Signed release APKs ship through GitHub Releases. No root or unlocked bootloader is required."
    },
    {
      id: "devicelab",
      name: "DEVH DeviceLab",
      version: "v1.0.0",
      status: "v1.0.0 released, dashboard in production",
      categories: ["android", "linux", "python", "devops"],
      stack: ["Python", "Typer", "Rich", "ADB", "Fastboot", "Pytest"],
      repo: "https://github.com/z3nGENZ/devh-devicelab",
      live: "https://rex.tail739afc.ts.net",
      summary: "A professional Android device diagnostics platform for Linux.",
      detail: "Connect a device over USB or wireless ADB and run hardware, battery, storage and security audits, get a 0–100 device health score, and export JSON/HTML reports. A live web dashboard streams device state in real time. It is CI-tested and packaged as a native .deb release, and the dashboard runs in production as a systemd service."
    },
    {
      id: "lhi",
      name: "Linux Hardware Intelligence",
      version: "v0.1.0",
      status: "v0.1.0 released, dashboard in production",
      categories: ["linux", "c", "devops"],
      stack: ["C11", "CMake", "libpci", "SMART", "systemd"],
      repo: "https://github.com/z3nGENZ/linux-hardware-intelligence",
      live: "https://rex.tail739afc.ts.net:8443",
      summary: "A hardware discovery and monitoring engine for Linux, written in C11.",
      detail: "Inventories CPU, memory, GPUs (NVIDIA and AMD), storage with SMART health, the full PCI/USB device tree and thermal sensors by reading sysfs/procfs and libpci directly, then detects changes between snapshots. Results stream to a live web dashboard deployed as a systemd service."
    },
    {
      id: "androlink",
      name: "AndroLink",
      version: "",
      status: "Active development, console in production",
      categories: ["android", "linux", "go", "devops"],
      stack: ["Go", "ADB", "OpenSSH", "SFTP", "SQLite"],
      repo: "https://github.com/z3nGENZ/androlink",
      live: "https://rex.tail739afc.ts.net:10000",
      summary: "One Go CLI and web console to manage many Android devices from Linux.",
      detail: "USB and wireless ADB with pairing, SSH/SFTP as a second transport, file transfer, log collection and authorized remote command execution. Every action is written to a SQLite audit log, and a built-in scheduler runs recurring device tasks unattended. Deployed publicly as a systemd service."
    },
    {
      id: "srcbeast",
      name: "SRC BEAST API",
      version: "",
      status: "In production",
      categories: ["devops"],
      stack: ["JavaScript", "Node", "Neon Postgres", "Upstash Redis", "Vercel"],
      repo: "https://github.com/z3nGENZ/src-beast-server",
      live: "",
      summary: "A license-key verification backend for Android apps, with real users.",
      detail: "Keys are bound to a device limit and enforced server-side, expiry is checked on every call, and a bearer-token-protected admin API handles creating, revoking and renewing keys. Rate limiting runs on Upstash Redis, data lives in Neon Postgres, and the service is deployed serverless on Vercel."
    }
  ],

  skills: {
    languages: ["Python", "Go", "Rust", "C", "Kotlin"],
    systems: ["Linux (Debian)", "systemd", "Android internals", "ADB", "Fastboot", "SSH / SFTP", "SQLite"],
    devops: ["GitHub Actions CI/CD", "Git & GitHub", "signed releases", "packaging (.deb, APK, binaries)", "Tailscale & Cloudflare tunnels", "REST APIs"]
  },

  deployment: "Every project follows the same path: built on a Debian workstation, tested in GitHub Actions CI on every push, released as versioned signed artifacts (.deb packages, APKs, static binaries), and deployed as systemd services on Keshav's own Linux server, exposed publicly through secure Tailscale Funnel tunnels with live dashboards. Three services are live right now: the DeviceLab dashboard, the Linux Hardware Intelligence dashboard and the AndroLink console.",

  intents: [
    {
      id: "who",
      keywords: ["who is", "who's", "about keshav", "tell me about him", "introduce", "keshav kumar", "deva"],
      answer: "Keshav Kumar (also known as Deva, GitHub: z3nGENZ) is a student developer from Bihar, India — Class 12 (PCM) at Delhi Public School, graduating 2027. He works at the layer where software meets hardware: Linux systems, Android internals and DevOps tooling. He has shipped 10+ open-source projects, including a Debian runtime for Android, a device diagnostics platform and a C hardware-monitoring engine — all deployed in production on his own server."
    },
    {
      id: "internships",
      keywords: ["internship", "intern", "hire", "hiring", "job", "opportunit", "looking for", "available", "work with"],
      answer: "Yes — Keshav is open to internships in software, Android, Linux or DevOps, as well as mentorship from engineers working on systems software and collaborations on open-source tooling. He graduates school in 2027. The fastest way to reach him is email: z3nxyron@gmail.com."
    },
    {
      id: "contact",
      keywords: ["contact", "email", "reach", "get in touch", "message him"],
      answer: "You can reach Keshav by email at z3nxyron@gmail.com (fastest response, usually within a day), on GitHub at github.com/z3nGENZ, or via the form on the Contact page. He's also on YouTube as AI Codder and Instagram as @_k3rex."
    },
    {
      id: "skills",
      keywords: ["skill", "stack", "technologies", "tech stack", "what does he use", "tools"],
      answer: "Keshav's working stack, taken from his shipped projects:\n• Languages: Python, Go, Rust, C, Kotlin\n• Systems: Linux (Debian), systemd, Android internals, ADB, Fastboot, SSH/SFTP, SQLite\n• DevOps: GitHub Actions CI/CD, Git, signed releases, packaging (.deb / APK), Tailscale & Cloudflare tunnels, REST APIs\nNo percentage bars — the projects are the proof."
    },
    {
      id: "linux",
      keywords: ["linux", "debian", "systemd", "kernel", "server"],
      answer: "Linux is Keshav's home turf. His Linux work includes: Linux Hardware Intelligence (a C11 hardware discovery/monitoring engine reading sysfs/procfs), ANLR (a Debian 13 userspace running on Android), DeviceLab and AndroLink (Linux-hosted Android tooling), and his own Debian server where the projects run as systemd services. Ask about any of them by name."
    },
    {
      id: "android",
      keywords: ["android", "adb", "fastboot", "phone", "device"],
      answer: "Android projects: ANLR (Debian 13 running on Android with a real terminal), DEVH DeviceLab (device diagnostics — hardware/battery/security audits and health scores), AndroLink (multi-device management over ADB/SSH), and the SRC BEAST API (license verification backend for Android apps). Which one do you want to know more about?"
    },
    {
      id: "deployment",
      keywords: ["deploy", "ci", "cd", "pipeline", "production", "hosting", "release"],
      answer: "Every project follows the same production path: built on a Debian workstation → GitHub Actions CI runs tests on every push → versioned, signed releases (.deb, APKs, binaries) → deployed as systemd services on his own Linux server, exposed publicly via secure tunnels with live dashboards. The Systems Lab page shows the live deployment status."
    },
    {
      id: "github",
      keywords: ["github", "repositories", "repos", "open source", "code"],
      answer: "Everything is public on GitHub at github.com/z3nGENZ — 16 public repositories including the five main projects (ANLR, DeviceLab, Linux Hardware Intelligence, AndroLink, SRC BEAST API) plus smaller tools. The Work page lists his repositories live from the GitHub API."
    },
    {
      id: "education",
      keywords: ["school", "education", "study", "student", "class", "college"],
      answer: "Keshav is a Class 12 student (Physics, Chemistry, Mathematics) at Delhi Public School, Bihar, India, graduating in 2027. His systems and DevOps work is self-driven and open source — the GitHub profile and live deployments are his portfolio of evidence."
    },
    {
      id: "experience",
      keywords: ["experience", "background", "journey", "how long", "career"],
      answer: "Keshav is a school student (graduating 2027), so his experience is project-based rather than employment-based — and it's substantial: five production projects across five languages (Python, Go, Rust, C, Kotlin), each taken from an operational problem he had himself, then built, CI-tested, released and deployed to production on his own server. The About page tells the story in his own words."
    }
  ],

  fallback: "I can only answer questions about Keshav, his projects, skills and how to reach him — using verified portfolio data. Try asking:\n• What is ANLR?\n• Which projects use Rust?\n• Show Android projects\n• How can I contact Keshav?"
};
