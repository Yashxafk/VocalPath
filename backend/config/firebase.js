const admin = require("firebase-admin");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const serviceAccountPath = process.env.FIREBASE_CREDENTIALS_PATH;

let db = null;

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  try {
    let serviceAccount;
    
    // Check if service account is provided as JSON string (for Vercel)
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      try {
        serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
      } catch (parseError) {
        throw new Error('Invalid FIREBASE_SERVICE_ACCOUNT JSON format');
      }
    } else if (serviceAccountPath) {
      // Use file-based credentials (for local development)
      serviceAccount = require(path.resolve(serviceAccountPath));
    } else {
      throw new Error('Firebase credentials not configured. Set either FIREBASE_SERVICE_ACCOUNT or FIREBASE_CREDENTIALS_PATH');
    }
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    
    console.log('Firebase Admin SDK initialized successfully');
    db = admin.firestore();
  } catch (error) {
    console.error('Error initializing Firebase Admin SDK:', error.message);
    console.log('Make sure your serviceAccountKey.json file exists and FIREBASE_CREDENTIALS_PATH is set correctly in .env');
    console.log('Firebase features will be disabled until configured properly.');
    
    // Provide mock database for development/testing with username tracking
    const mockStorage = {
      users: [],
      speech_analyses: []
    };
    
    // Create mock database with both Firebase API and simplified API
    db = {
      // Firebase-style API
      collection: (name) => ({
        add: (data) => {
          const id = `mock-${Date.now()}`;
          mockStorage[name].push({ id, ...data });
          return Promise.resolve({ id });
        },
        where: (field, operator, value) => ({
          orderBy: (field, direction) => ({
            get: () => {
              let results = mockStorage[name] || [];
              if (field && value !== undefined) {
                results = results.filter(item => item[field] === value);
              }
              
              // Sort by timestamp if available
              if (direction === 'desc') {
                results.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
              }
              
              return Promise.resolve({
                empty: results.length === 0,
                forEach: (callback) => results.forEach(callback),
                docs: results.map(item => ({ id: item.id, data: () => item }))
              });
            }
          }),
          limit: (limit) => ({
            get: () => {
              let results = mockStorage[name] || [];
              if (field && value !== undefined) {
                results = results.filter(item => item[field] === value);
              }
              results = results.slice(0, limit);
              return Promise.resolve({
                empty: results.length === 0,
                forEach: (callback) => results.forEach(callback),
                docs: results.map(item => ({ id: item.id, data: () => item }))
              });
            }
          }),
          get: () => {
            let results = mockStorage[name] || [];
            if (field && value !== undefined) {
              results = results.filter(item => item[field] === value);
            }
            return Promise.resolve({
              empty: results.length === 0,
              forEach: (callback) => results.forEach(callback),
              docs: results.map(item => ({ id: item.id, data: () => item }))
            });
          }
        })
      }),
      // Simplified API for direct access
      getCollection: (name) => mockStorage[name] || [],
      // Add method for mock storage
      addToCollection: (name, data) => {
        const id = `mock-${Date.now()}`;
        mockStorage[name].push({ id, ...data });
        return { id };
      }
    };
  }
}

module.exports = db;