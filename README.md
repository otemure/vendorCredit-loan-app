Loan Application — Frontend Assessment (VendorCredit)
React app for the VendorCredit frontend assessment. Users can sign up, sign in, apply for a loan, and check their loan history. Built with React, Firebase Auth, and Firestore.

Stack
React 19 (Vite), React Router
Firebase Authentication + Firestore
Note on the brief
The brief's objective line mentioned VueJs, but the Technical Stack section listed ReactJs, and it also listed both a .NET API and Firebase as backend. I flagged this with the hiring team and got confirmation to go with React + Firebase only, no .NET.

Since Firestore's client SDK already handles full CRUD for loan applications, I didn't see a need to bolt on a separate API layer — felt like unnecessary complexity for what this needed to do.

Setup
Install:
bash
   npm install
Env vars — copy the example and fill in your own Firebase project's values:
bash
   cp .env.example .env
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
Get these from Firebase Console → Project Settings → Your apps.

Run it:
bash
   npm run dev
Runs on http://localhost:5173.

Build:
bash
   npm run build
What's in it
Sign Up — email/password via Firebase Auth, validation, error messages
Sign In — email/password, handles wrong password / unknown user cases
Apply for Loan — amount, purpose, term, with validation, loading state, success/error feedback. Writes to a loanApplications collection in Firestore, tagged with the user's UID
Loan History — pulls all loans for the signed-in user, newest first, with loading and empty states
Routes for applying and history are protected — redirects to sign in if you're not logged in
Structure
src/
  firebase.js              # Firebase init (Auth + Firestore)
  App.jsx                  # Routes
  App.css                  # Styling
  context/
    AuthContext.jsx        # Tracks signed-in user
  components/
    ProtectedRoute.jsx     # Redirects to /signin if not authenticated
    Sidebar.jsx             # Nav + sign out
  pages/
    SignUp.jsx
    SignIn.jsx
    LoanApplication.jsx
    LoanHistory.jsx
Notes
Firestore's running in test mode for now, just to keep setup simple for the assessment. For production I'd lock it down with rules like:
  match /loanApplications/{loanId} {
    allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
  }
If Loan History throws an index error the first time you run it, that's normal — Firestore needs to build a composite index for the userId + createdAt query. It'll give you a link in the console to create it, and it resolves on its own after a minute or two.




