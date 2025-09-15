# VocalPath Backend

This is the backend API for VocalPath, a speech practice application that analyzes pronunciation using Google Gemini AI and stores practice results in Firebase.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account with Firestore database
- Google Gemini API key

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend root directory with the following variables:

```env
GEMINI_API_KEY=your_gemini_api_key_here
FIREBASE_CREDENTIALS_PATH=./serviceAccountKey.json
PORT=5000
```

### 3. Firebase Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings → Service Accounts
4. Click "Generate new private key"
5. Download the JSON file and rename it to `serviceAccountKey.json`
6. Place it in the backend root directory (same level as `server.js`)

### 4. Run the Server

#### Development Mode (with auto-restart)
```bash
npm run dev
```

#### Production Mode
```bash
node server.js
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/` - Returns server status

### Speech Analysis
- **POST** `/analyze` - Analyze speech audio
  - Accepts: multipart/form-data
  - Required fields: `file` (audio file), `reference_text`, `user_id`

### User Progress
- **GET** `/progress/:user_id` - Get user's practice history

## Project Structure

```
backend/
├── config/
│   ├── firebase.js          # Firebase configuration
├── controllers/
│   ├── analyzeController.js    # Speech analysis logic
│   ├── progressController.js   # User progress retrieval
├── routes/
│   ├── analyze.js         # Analysis routes
│   ├── progress.js        # Progress routes
│   └── index.js           # Route aggregation
├── services/
│   ├── geminiService.js   # Gemini AI integration
├── .env                   # Environment variables (create this)
├── .gitignore           # Git ignore rules
├── package.json
├── README.md
├── server.js            # Main server file
└── serviceAccountKey.json # Firebase credentials (download this)
```

## Troubleshooting

### Firebase Issues
- Ensure `serviceAccountKey.json` exists in the backend root
- Verify `FIREBASE_CREDENTIALS_PATH` in `.env` points to the correct file
- Check that your Firebase project has Firestore enabled

### Gemini API Issues
- Ensure your `GEMINI_API_KEY` is valid and has proper permissions
- Check API quota limits if requests are failing

### Port Already in Use
- Change the `PORT` value in `.env` file
- Or use: `PORT=5001 npm run dev`

## Development Notes

- The backend includes graceful degradation for missing Firebase configuration
- Mock database responses are provided when Firebase is not configured
- All endpoints return JSON responses
- CORS is enabled for frontend integration

## Security Notes

- Never commit `.env` or `serviceAccountKey.json` to version control
- These files contain sensitive credentials
- Use environment variables for all configuration