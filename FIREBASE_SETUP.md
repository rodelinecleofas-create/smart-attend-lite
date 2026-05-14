# Firebase Setup Guide

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project"
3. Enter your project name (e.g., `smart-attend-lite`)
4. Follow the setup wizard

## Step 2: Create a Web App

1. In the Firebase Console, click the web icon `</>` to create a web app
2. Register your app
3. Copy the Firebase config

## Step 3: Set Up Firestore Database

1. Go to **Build > Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (for development only)
4. Select a location near you
5. Click "Enable"

## Step 4: Create Collections and Data

### Create `students` Collection:
```
Collection: students
Fields:
- name (string)
- email (string, optional)
- createdAt (timestamp)
```

### Create `attendance` Collection:
```
Collection: attendance
Fields:
- studentId (string)
- date (timestamp)
- status (string) - "present", "absent", "late"
- createdAt (timestamp)
```

## Step 5: Set Environment Variables

1. Copy your Firebase config from the web app settings
2. Create a `.env.local` file in the root of your project
3. Fill in the values from Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
```

## Step 6: Deploy to Vercel

1. Push your code to GitHub
2. Connect GitHub to Vercel
3. In Vercel dashboard, go to **Settings > Environment Variables**
4. Add all the Firebase environment variables from Step 5
5. Deploy!

## Important Security Notes

- **Test mode is NOT for production**. Set up proper Firestore Security Rules when ready:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

- Consider adding Firebase Authentication for production use
- Never expose your API key - use `NEXT_PUBLIC_` prefix only for keys that should be public

## Testing Your Setup

Once environment variables are set:
1. Run `npm run dev` locally
2. Try adding a student - it should appear in Firestore
3. Mark attendance - records should appear in Firestore
4. View reports - should show attendance stats

## Troubleshooting

### "Firebase config is not initialized"
- Check that `.env.local` has all required variables
- Verify variable names match exactly in `lib/firebase.js`

### "Permission denied" errors
- Check Firestore Security Rules
- Ensure collections are created in Firestore console

### Students not showing up
- Verify `NEXT_PUBLIC_FIREBASE_PROJECT_ID` is correct
- Check Firestore console to see if data is being saved
