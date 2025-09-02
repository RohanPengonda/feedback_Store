# Feedback Store

This project is a Node.js backend API for managing feedbacks. It uses Express for routing, Mongoose for MongoDB integration, and supports CORS for cross-origin requests. Environment variables are managed with dotenv.

## Features

- RESTful API for feedback management
- MongoDB database integration
- Modular route handling
- Environment variable support
- CORS enabled

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or cloud)

### Installation

1. Clone the repository:

   ```
   git clone <your-repo-url>
   cd Feedback_Store/Backend
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Create a `.env` file in the `Backend` folder:

   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```

4. Start the server:
   ```
   npm start
   ```
   or
   ```
   node server.js
   ```

## API Endpoints

- `POST /api/feedback` — Submit feedback
- `GET /api/feedback` — Get all feedback

## Project Structure

```
Backend/
├── routes/
│   └── feedbackRoutes.js
├── modules/
│   └── Feedback.js
├── server.js
├── .env
└── package.json
```

## Environment Variables

- `MONGO_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)

## Frontend Usage

A sample React component (`Feedback.jsx`) is provided for submitting feedback to the backend API. It uses a textarea for input and sends a POST request to `http://localhost:5000/api/feedback`.

**Usage:**

- Enter feedback in the textarea.
- Click "Submit" to send feedback to the backend.
- Click "Clear" to reset the input field.

## Frontend Project Structure

```
feedback_store/
├── src/
│   ├── components/
│   │   ├── Feedback.jsx
│   │   └── ShowFeedback.jsx
│   ├── App.jsx
│   ├── index.js
│   └── ...
├── public/
│   └── index.html
├── package.json
└── ...
```

## License

MIT

## FeedBackStore Demo Video

Watch a demo of the FeedBackStore application:

[FeedBackStore Demo Video](/FeedBackStore_Demo.mp4)

---

Feel free to customize this README for your specific needs!
