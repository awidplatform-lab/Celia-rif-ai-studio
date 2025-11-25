# Celia Rif AI Studio

Professional AI Image Editor and Video Generator tailored for creative professionals. This application integrates Google's Gemini 2.5 Flash and Veo models to provide high-quality image generation, editing, and video creation capabilities.

## Features

- **Text to Image**: Generate professional visuals using Gemini 2.5 Flash.
- **Image Editing**: Modify elements within an image using natural language.
- **Image Enhancement**: Upscale and improve image quality.
- **Video Generation**: Animate static images into 720p videos using Veo.
- **Logo Creation**: Specialized mode for vector-style brand logos.
- **Google Authentication**: Secure sign-in integrated with Firebase.

## Setup

1. Clone the repository.
2. Create a `.env` file in the root directory with the following keys:

```env
API_KEY=your_google_genai_api_key
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

3. Install dependencies and run.

## Technologies

- React 19
- Tailwind CSS
- Google Gemini API (@google/genai)
- Firebase Auth
