const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;

// ─────────────────────────────────────────
//  Middleware
// ─────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ─────────────────────────────────────────
//  Logger
// ─────────────────────────────────────────
const logFilePath = path.join(__dirname, "requests.log");

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${req.method.padEnd(6)} ${req.originalUrl}\n`;

  process.stdout.write(logMessage);

  fs.appendFile(logFilePath, logMessage, (err) => {
    if (err) console.error("Logger error:", err.message);
  });

  next();
});

// ─────────────────────────────────────────
//  Shared HTML Shell
// ─────────────────────────────────────────
const shell = (title, body) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — Nexus</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #0a0a0f;
      --surface:   #111118;
      --border:    rgba(255,255,255,0.07);
      --accent:    #c8f060;
      --accent2:   #60c8f0;
      --text:      #e8e8f0;
      --muted:     #6b6b80;
      --danger:    #f06060;
      --radius:    14px;
      --font-head: 'Syne', sans-serif;
      --font-body: 'DM Sans', sans-serif;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-body);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      background-image:
        radial-gradient(ellipse 80% 60% at 20% -10%, rgba(200,240,96,0.06) 0%, transparent 60%),
        radial-gradient(ellipse 60% 50% at 80% 110%, rgba(96,200,240,0.06) 0%, transparent 60%);
    }

    nav {
      position: fixed;
      top: 0; left: 0; right: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.1rem 2.5rem;
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(12px);
      background: rgba(10,10,15,0.7);
      z-index: 100;
    }

    nav .logo {
      font-family: var(--font-head);
      font-weight: 800;
      font-size: 1.25rem;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    nav .logo span { color: var(--accent); }

    nav ul {
      list-style: none;
      display: flex;
      gap: 2rem;
    }

    nav a {
      text-decoration: none;
      color: var(--muted);
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.02em;
      transition: color 0.2s;
    }

    nav a:hover { color: var(--text); }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 2.8rem 3rem;
      width: 100%;
      max-width: 440px;
      position: relative;
      overflow: hidden;
      animation: fadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
    }

    .card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 0%, rgba(200,240,96,0.05) 0%, transparent 70%);
      pointer-events: none;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .card-label {
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 0.6rem;
    }

    .card-title {
      font-family: var(--font-head);
      font-size: 1.85rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.1;
      margin-bottom: 0.5rem;
    }

    .card-sub {
      font-size: 0.875rem;
      color: var(--muted);
      margin-bottom: 2.2rem;
      line-height: 1.5;
    }

    .form-group {
      margin-bottom: 1.2rem;
    }

    label {
      display: block;
      font-size: 0.78rem;
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 0.5rem;
    }

    input[type="text"],
    input[type="email"],
    input[type="password"] {
      width: 100%;
      padding: 0.75rem 1rem;
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-family: var(--font-body);
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
    }

    input:focus {
      border-color: var(--accent);
      background: rgba(200,240,96,0.04);
      box-shadow: 0 0 0 3px rgba(200,240,96,0.08);
    }

    input::placeholder { color: rgba(255,255,255,0.2); }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.85rem 1.5rem;
      background: var(--accent);
      color: #0a0a0f;
      border: none;
      border-radius: 8px;
      font-family: var(--font-head);
      font-size: 0.95rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      cursor: pointer;
      margin-top: 0.8rem;
      transition: opacity 0.2s, transform 0.15s;
    }

    .btn:hover  { opacity: 0.88; transform: translateY(-1px); }
    .btn:active { transform: translateY(0); }

    .btn-ghost {
      background: transparent;
      color: var(--text);
      border: 1px solid var(--border);
    }

    .btn-ghost:hover { background: rgba(255,255,255,0.05); opacity: 1; }

    .divider {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin: 1.5rem 0;
      color: var(--muted);
      font-size: 0.78rem;
    }

    .divider::before, .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--border);
    }

    .helper-text {
      text-align: center;
      font-size: 0.82rem;
      color: var(--muted);
      margin-top: 1.4rem;
    }

    .helper-text a {
      color: var(--accent2);
      text-decoration: none;
      font-weight: 500;
    }

    .helper-text a:hover { text-decoration: underline; }

    .badge {
      display: inline-block;
      padding: 0.3rem 0.8rem;
      background: rgba(200,240,96,0.12);
      color: var(--accent);
      border-radius: 100px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.06em;
    }

    .prose {
      max-width: 580px;
      text-align: center;
    }

    .prose h1 {
      font-family: var(--font-head);
      font-size: 3rem;
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.05;
      margin-bottom: 1rem;
    }

    .prose p { color: var(--muted); line-height: 1.7; margin-bottom: 1.5rem; }

    .tag-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      justify-content: center;
      margin: 1.5rem 0;
    }

    .tag {
      padding: 0.35rem 0.9rem;
      border: 1px solid var(--border);
      border-radius: 100px;
      font-size: 0.78rem;
      color: var(--muted);
      font-weight: 500;
    }

    .success-icon {
      width: 56px;
      height: 56px;
      background: rgba(200,240,96,0.12);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      font-size: 1.5rem;
    }

    .error-icon {
      background: rgba(240,96,96,0.12);
    }

    footer {
      position: fixed;
      bottom: 1.5rem;
      font-size: 0.75rem;
      color: var(--muted);
      letter-spacing: 0.04em;
    }
  </style>
</head>
<body>
  <nav>
    <div class="logo">NEX<span>.</span>US</div>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/contact">Contact</a></li>
      <li><a href="/login">Login</a></li>
    </ul>
  </nav>

  ${body}

  <footer>© ${new Date().getFullYear()} Nexus Platform — All rights reserved</footer>
</body>
</html>`;

// ─────────────────────────────────────────
//  Routes
// ─────────────────────────────────────────

// Home
app.get("/", (req, res) => {
  res.send(shell("Home", `
    <div class="prose">
      <div class="tag-row">
        <span class="badge">v2.0</span>
        <span class="tag">Express.js</span>
        <span class="tag">Node.js</span>
        <span class="tag">REST API</span>
      </div>
      <h1>Welcome to<br/>Nexus Platform</h1>
      <p>A clean, production-ready Express server with structured routing, request logging, and polished UI templates.</p>
      <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
        <a href="/login" style="text-decoration:none"><button class="btn" style="width:auto;padding:0.75rem 2rem">Get Started →</button></a>
        <a href="/about" style="text-decoration:none"><button class="btn btn-ghost" style="width:auto;padding:0.75rem 2rem">Learn More</button></a>
      </div>
    </div>
  `));
});

// About
app.get("/about", (req, res) => {
  res.send(shell("About", `
    <div class="card" style="max-width:520px;">
      <p class="card-label">About</p>
      <h2 class="card-title">Built for scale.<br/>Designed for clarity.</h2>
      <p class="card-sub">Nexus is a demonstration of production-grade Express architecture — featuring middleware-first design, structured error handling, and a polished frontend layer.</p>
      <div class="tag-row" style="justify-content:flex-start;">
        <span class="tag">Request Logging</span>
        <span class="tag">Error Middleware</span>
        <span class="tag">Form Handling</span>
        <span class="tag">REST Routes</span>
      </div>
    </div>
  `));
});

// Contact
app.get("/contact", (req, res) => {
  res.send(shell("Contact", `
    <div class="card">
      <p class="card-label">Contact</p>
      <h2 class="card-title">Get in touch</h2>
      <p class="card-sub">Reach out and we'll respond within 24 hours.</p>
      <div style="display:flex;align-items:center;gap:0.75rem;padding:1rem;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:8px;">
        <span style="font-size:1.2rem;">✉️</span>
        <span style="font-size:0.9rem;color:var(--accent2);">contact@nexus-platform.dev</span>
      </div>
    </div>
  `));
});

// Greet
app.get("/greet", (req, res) => {
  const name = req.query.name || "Stranger";
  res.send(shell("Greet", `
    <div class="card" style="text-align:center;">
      <div class="success-icon">👋</div>
      <p class="card-label">Greeting</p>
      <h2 class="card-title">Hello, ${name}!</h2>
      <p class="card-sub">You've reached the greet endpoint. Pass <code style="color:var(--accent);background:rgba(200,240,96,0.08);padding:0.1rem 0.4rem;border-radius:4px;">?name=YourName</code> in the URL to personalize.</p>
    </div>
  `));
});

// ─── Login ─────────────────────────────────
app.get("/login", (req, res) => {
  res.send(shell("Login", `
    <div class="card">
      <p class="card-label">Secure Access</p>
      <h2 class="card-title">Sign in to<br/>your account</h2>
      <p class="card-sub">Welcome back. Enter your credentials to continue.</p>

      <form action="/login" method="POST" autocomplete="off">
        <div class="form-group">
          <label for="email">Email address</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required />
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input type="password" id="password" name="password" placeholder="••••••••" required />
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <label style="display:flex;align-items:center;gap:0.5rem;text-transform:none;letter-spacing:0;font-size:0.85rem;cursor:pointer;">
            <input type="checkbox" name="remember" style="width:auto;accent-color:var(--accent);" />
            Remember me
          </label>
          <a href="#" style="font-size:0.82rem;color:var(--accent2);text-decoration:none;">Forgot password?</a>
        </div>

        <button type="submit" class="btn">Sign In →</button>
      </form>

      <div class="divider">or continue with</div>

      <div style="display:flex;gap:0.75rem;">
        <button class="btn btn-ghost" style="flex:1;font-family:var(--font-body);font-weight:500;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Google
        </button>
        <button class="btn btn-ghost" style="flex:1;font-family:var(--font-body);font-weight:500;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          GitHub
        </button>
      </div>

      <p class="helper-text">
        Don't have an account? <a href="/register">Create one →</a>
      </p>
    </div>
  `));
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send(shell("Error", `
      <div class="card" style="text-align:center;">
        <div class="success-icon error-icon">⚠️</div>
        <p class="card-label" style="color:var(--danger);">Validation Error</p>
        <h2 class="card-title">Missing Fields</h2>
        <p class="card-sub">Please provide both email and password to sign in.</p>
        <a href="/login" style="text-decoration:none"><button class="btn">← Try Again</button></a>
      </div>
    `));
  }

  // Demo authentication — replace with real DB lookup
  res.send(shell("Dashboard", `
    <div class="card" style="text-align:center;">
      <div class="success-icon">✓</div>
      <p class="card-label">Authenticated</p>
      <h2 class="card-title">Welcome back!</h2>
      <p class="card-sub">Signed in as <strong style="color:var(--accent2);">${email}</strong></p>
      <a href="/" style="text-decoration:none"><button class="btn">Go to Dashboard →</button></a>
    </div>
  `));
});

// ─── Contact Form ──────────────────────────
app.get("/form", (req, res) => {
  res.send(shell("Contact Form", `
    <div class="card">
      <p class="card-label">Get in Touch</p>
      <h2 class="card-title">Send us<br/>a message</h2>
      <p class="card-sub">We'd love to hear from you. Fill out the form below.</p>

      <form action="/submit" method="POST">
        <div class="form-group">
          <label for="name">Full Name</label>
          <input type="text" id="name" name="name" placeholder="Jane Doe" required />
        </div>
        <div class="form-group">
          <label for="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="jane@example.com" required />
        </div>
        <button type="submit" class="btn">Send Message →</button>
      </form>
    </div>
  `));
});

app.post("/submit", (req, res) => {
  const { name, email } = req.body;
  res.send(shell("Submitted", `
    <div class="card" style="text-align:center;">
      <div class="success-icon">✓</div>
      <p class="card-label">Success</p>
      <h2 class="card-title">Message received!</h2>
      <p class="card-sub">Thanks, <strong style="color:var(--accent2);">${name}</strong>. We'll reach out to <strong style="color:var(--accent2);">${email}</strong> shortly.</p>
      <a href="/" style="text-decoration:none"><button class="btn">← Back to Home</button></a>
    </div>
  `));
});

// ─────────────────────────────────────────
//  Error Routes
// ─────────────────────────────────────────

app.get("/error", (req, res, next) => {
  next(new Error("Simulated server error for testing purposes."));
});

// 404 Handler
app.use((req, res) => {
  res.status(404).send(shell("404 Not Found", `
    <div class="card" style="text-align:center;">
      <div class="success-icon error-icon">404</div>
      <p class="card-label" style="color:var(--danger);">Not Found</p>
      <h2 class="card-title">Page doesn't exist</h2>
      <p class="card-sub">The route <code style="color:var(--accent);background:rgba(200,240,96,0.08);padding:0.1rem 0.5rem;border-radius:4px;">${req.originalUrl}</code> could not be found.</p>
      <a href="/" style="text-decoration:none"><button class="btn">← Back to Home</button></a>
    </div>
  `));
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  res.status(500).send(shell("Server Error", `
    <div class="card" style="text-align:center;">
      <div class="success-icon error-icon">⚠️</div>
      <p class="card-label" style="color:var(--danger);">500 Internal Error</p>
      <h2 class="card-title">Something went wrong</h2>
      <p class="card-sub">${err.message}</p>
      <a href="/" style="text-decoration:none"><button class="btn">← Back to Home</button></a>
    </div>
  `));
});

// ─────────────────────────────────────────
//  Start Server
// ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  🚀  Nexus server running → http://localhost:${PORT}\n`);
});
