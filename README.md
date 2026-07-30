# Loan Application — Frontend Assessment (VendorCredit)

A React web application where customers can sign up, sign in, apply for a loan, and view their loan history — built with **React**, **Firebase Authentication**, and **Firestore**.

## Tech Stack

- **Frontend:** React 19 (via Vite), React Router
- **Auth & Database:** Firebase (Authentication + Firestore)

## A Note on Scope

The original brief mentioned VueJs in the objective line but listed **ReactJs** under Technical Stack, and listed both a **.NET API** and **Firebase** as backend options. This was clarified directly with the hiring team, who confirmed:

> "Please [proceed] with React and Firebase only. The VueJs and .NET can be ignored."

Accordingly, this project uses **React + Firebase only**. Firestore's client SDK natively provides full CRUD (create, read, update) for loan applications, so no separate backend API layer was needed — keeping the architecture simple and avoiding a redundant middle tier.

## Project Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment variables:**
   This project reads Firebase config from environment variables (never committed to the repo). Copy the example file and fill in your own Firebase project's credentials:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your Firebase project's values:
   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   ```
   These values are available in your Firebase Console under **Project Settings → Your apps → SDK setup and configuration**.

3. **Run the dev server:**
   ```bash
   npm run dev
   ```
   App will be available at `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```

## Features

- **Sign Up** — Email/password registration via Firebase Auth, with validation and clear error messages.
- **Sign In** — Email/password login via Firebase Auth, with friendly error handling (wrong password, unknown user, etc).
- **Loan Application** — Authenticated users can submit a loan request (amount, purpose, term) with input validation, a loading state during submission, and success/error feedback. Data is written to a `loanApplications` collection in Firestore, tagged with the submitting user's UID.
- **Loan History** — Fetches and displays all loans tied to the signed-in user, ordered newest-first, with loading and empty states handled explicitly.
- **Protected Routes** — The Loan Application and Loan History screens are only accessible when signed in; unauthenticated visitors are redirected to Sign In.

## Project Structure

```
src/
  firebase.js              # Firebase app initialization (Auth + Firestore)
  App.jsx                  # Route definitions
  App.css                  # Global styling
  context/
    AuthContext.jsx        # Tracks signed-in user across the app
  components/
    ProtectedRoute.jsx     # Redirects unauthenticated users to /signin
    Navbar.jsx             # Top nav with sign out
  pages/
    SignUp.jsx
    SignIn.jsx
    LoanApplication.jsx
    LoanHistory.jsx
```

## Additional Notes

- Firestore is currently running in **test mode** for ease of assessment setup. In a production environment, this would be replaced with rules restricting reads/writes to the authenticated owner of each document, e.g.:
  ```
  match /loanApplications/{loanId} {
    allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
  }
  ```
- If Loan History shows an index-related error on first run, Firestore may need a minute to build a composite index for the `userId` + `createdAt` query — this is expected on a fresh project and resolves automatically (Firestore will show a direct link in the browser console to create the index if needed).
