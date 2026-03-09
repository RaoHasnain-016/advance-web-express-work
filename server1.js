const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 4000;

// Form data parse karne ke liye
app.use(express.urlencoded({ extended: true }));

// Log file path
const logFilePath = path.join(__dirname, "requests.log");

// Request logging middleware
app.use((req, res, next) => {
  const logMessage = `${new Date().toISOString()} | ${req.method} ${req.originalUrl}\n`;

  console.log(logMessage.trim());

  fs.appendFile(logFilePath, logMessage, (err) => {
    if (err) {
      console.error("Failed to write to log file:", err.message);
    }
  });

  next();
});

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to the Express Server!");
});

// About route
app.get("/about", (req, res) => {
  res.send("This is the About page.");
});

// Contact route
app.get("/contact", (req, res) => {
  res.send("Contact us at contact@domain.com");
});

// Greet route
app.get("/greet", (req, res) => {
  const name = req.query.name || "Stranger";
  res.send(`Hello, ${name}!`);
});

// Form route
app.get("/form", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Simple Form</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #f4f4f4;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .form-container {
          background: white;
          padding: 25px;
          border: 1px solid #ccc;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          width: 300px;
          text-align: center;
        }
        input {
          width: 90%;
          padding: 10px;
          margin: 10px 0;
          border: 1px solid #aaa;
          border-radius: 4px;
        }
        button {
          padding: 10px 20px;
          border: none;
          background: #007bff;
          color: white;
          border-radius: 4px;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <div class="form-container">
        <h2>Contact Form</h2>
        <form action="/submit" method="POST">
          <input type="text" name="name" placeholder="Enter your name" required />
          <input type="email" name="email" placeholder="Enter your email" required />
          <button type="submit">Submit</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

// Submit route
app.post("/submit", (req, res) => {
  const { name, email } = req.body;
  res.send(`Form submitted! Name: ${name}, Email: ${email}`);
});

// Error test route
app.get("/error", (req, res, next) => {
  const err = new Error("Something went wrong!");
  next(err);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});