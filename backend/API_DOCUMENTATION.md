# VocalPath Backend API Documentation

## Overview
This API provides speech analysis and progress tracking capabilities for the VocalPath application. Users can sign up with unique usernames, analyze their speech for accuracy and fluency, and track their progress over time.

## Base URL
- **Development**: `http://localhost:5000`
- **Production**: `https://your-domain.com`

## Authentication
The API uses username-based authentication. All requests that require user identification should include a valid username that exists in the system.

## Endpoints

### User Management

#### 1. User Signup
Create a new user account with a unique username.

- **URL**: `/signup`
- **Method**: `POST`
- **Content-Type**: `application/json`

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "fullName": "John Doe"
}
```

**Success Response:**
- **Code**: 201
- **Content:**
```json
{
  "status": "success",
  "message": "User created successfully",
  "user": {
    "id": "abc123",
    "username": "johndoe",
    "email": "john@example.com",
    "fullName": "John Doe",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Error Response:**
- **Code**: 400 (Validation error) / 409 (Username already exists)

#### 2. Check Username Availability
Check if a username is available for registration.

- **URL**: `/check-username/:username`
- **Method**: `GET`

**Success Response:**
- **Code**: 200
- **Content:**
```json
{
  "available": true,
  "username": "johndoe"
}
```

#### 3. Get User by Username
Retrieve user information by username.

- **URL**: `/users/:username`
- **Method**: `GET`

**Success Response:**
- **Code**: 200
- **Content:**
```json
{
  "status": "success",
  "user": {
    "id": "abc123",
    "username": "johndoe",
    "email": "john@example.com",
    "fullName": "John Doe",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Speech Analysis

#### 4. Analyze Speech
Analyze speech for accuracy, fluency, and provide detailed feedback.

- **URL**: `/analyze`
- **Method**: `POST`
- **Content-Type**: `application/json`

**Request Body:**
```json
{
  "reference_text": "The quick brown fox jumps over the lazy dog",
  "username": "johndoe"
}
```

**Success Response:**
- **Code**: 200
- **Content:**
```json
{
  "status": "success",
  "username": "johndoe",
  "score": 85,
  "fluency_score": 78,
  "hesitations": 2,
  "pacing": "slightly_fast",
  "feedback": "Good pronunciation with minor hesitations. Try to maintain a more consistent pace.",
  "analysis_id": "xyz789"
}
```

**Error Response:**
- **Code**: 400 (Missing fields) / 404 (Username not found)

### Progress Tracking

#### 5. Get User Progress
Retrieve all practice results and progress statistics for a user.

- **URL**: `/progress/:username`
- **Method**: `GET`

**Success Response:**
- **Code**: 200
- **Content:**
```json
{
  "status": "success",
  "username": "johndoe",
  "total_sessions": 15,
  "average_score": 82,
  "average_fluency_score": 76,
  "practice_results": [
    {
      "id": "xyz789",
      "text": "The quick brown fox jumps over the lazy dog",
      "transcript": "The quick brown fox jumps over the lazy dog",
      "score": 85,
      "fluency_score": 78,
      "hesitations": 2,
      "pacing": "slightly_fast",
      "feedback": "Good pronunciation with minor hesitations...",
      "timestamp": "2024-01-15T14:30:00Z",
      "date": "1/15/2024"
    }
  ]
}
```

**Empty Progress Response:**
- **Code**: 200
- **Content:**
```json
{
  "status": "success",
  "username": "johndoe",
  "message": "No practice results found for this user",
  "total_sessions": 0,
  "average_score": 0,
  "average_fluency_score": 0,
  "practice_results": []
}
```

### Health Check

#### 6. Health Check
Verify the API is running and accessible.

- **URL**: `/health`
- **Method**: `GET`

**Success Response:**
- **Code**: 200
- **Content:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "status": "error",
  "message": "Descriptive error message"
}
```

Common HTTP status codes:
- **200**: Success
- **201**: Created
- **400**: Bad Request (validation errors)
- **404**: Not Found
- **409**: Conflict (duplicate username)
- **500**: Internal Server Error

## Data Models

### User Model
```javascript
{
  username: String,      // Unique, required
  email: String,         // Required, valid email format
  fullName: String,      // Required
  createdAt: Date        // Auto-generated
}
```

### Speech Analysis Model
```javascript
{
  username: String,      // Reference to user
  text: String,          // Reference text
  transcript: String,    // Actual spoken text
  score: Number,         // Accuracy score (0-100)
  fluency_score: Number, // Fluency score (0-100)
  hesitations: Number,   // Count of hesitations
  pacing: String,        // Pacing assessment
  feedback: String,      // Detailed feedback
  timestamp: Date        // Auto-generated
}
```

## Usage Examples

### Complete User Flow

1. **Sign up a new user:**
```bash
curl -X POST http://localhost:5000/signup \
  -H "Content-Type: application/json" \
  -d '{"username": "alice", "email": "alice@example.com", "fullName": "Alice Smith"}'
```

2. **Check username availability:**
```bash
curl http://localhost:5000/check-username/alice
```

3. **Analyze speech:**
```bash
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{"reference_text": "Hello world, this is a test", "username": "alice"}'
```

4. **Get user progress:**
```bash
curl http://localhost:5000/progress/alice
```

## Migration Notes

The API has been updated to use username-based identification instead of user_id. All endpoints now require a valid username that exists in the system. The database structure has been updated accordingly, with speech analyses and progress tracking now linked by username instead of user_id.