# Express Server Assignment

This project demonstrates a simple **Node.js server using Express**.  
It includes routing, middleware usage, form handling, logging, and error handling.

The server runs on **port 4000** and provides multiple routes for different functionalities.

---

## Features

- Express server running on port **4000**
- Multiple routes (`/`, `/about`, `/contact`)
- Dynamic greeting route using query parameters
- Request logging middleware (console + log file)
- Form submission using POST request
- HTML form with basic styling
- Centralized error handling with JSON response

---

## Project Structure


express-assignment
│
├── server.js # Main Express server
├── server1.js # Additional server file (if used)
├── package.json # Project dependencies
├── requests.log # Request log file
└── README.md # Project documentation


---

## Installation

Clone the repository:


git clone https://github.com/RaoHasnain-016/advance-web-express-work.git


Go to the project folder:


cd advance-web-express-work


Install dependencies:


npm install


---

## Running the Server

Start the server using:


node server.js


Server will start at:


http://localhost:4000


---

## Available Routes

### Home Route

GET /

Response:

Welcome to the Express Server!


### About Route

GET /about

Response:

This is the About page.


### Contact Route

GET /contact

Response:

Contact us at contact@domain.com


### Dynamic Greeting Route

GET /greet?name=John


Example response:

Hello, John!


If no name is provided:


Hello, Stranger!


---

## HTML Form

Open the form in the browser:


http://localhost:4000/form


The form includes:
- Name input
- Email input
- Submit button

After submitting, the server responds with:


Form submitted! Name: [name], Email: [email]


---

## Request Logging Middleware

Every request is logged with:

- HTTP method
- Requested route
- Timestamp

Logs appear in:

- Console
- `requests.log` file

Example log:


2026-03-09T10:30:00.000Z | GET /about


---

## Error Handling

If an error occurs, the server returns a JSON response:


{
"error": "Internal Server Error",
"message": "Something went wrong!"
}


You can test it using:


http://localhost:4000/error


---

## Technologies Used

- Node.js
- Express.js
- HTML
- CSS
- JavaScript

---

## Author

Muhammad Hasnain
