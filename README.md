# Campus Workspace

A lightweight, institutional React Single Page Application (SPA) where university students and staff can register with their `.ac.bd` email address, verify their account, and manage personal notes in a private Firebase-backed workspace.

**Live Deployment:** https://campus-workspace-xi.vercel.app

---

## Features

- **Institutional Authentication (`.ac.bd`):** Registration and sign-in are restricted to valid `.ac.bd` email addresses (including institutional subdomains such as `student@iiuc.ac.bd`).
- **Mandatory Email Verification:** Sends a verification email upon registration and blocks unverified accounts from entering the private workspace.
- **Persistent Auth State & Route Guards:** Uses Firebase `onAuthStateChanged` so browser refreshes preserve active sessions, while `<ProtectedRoute>` restricts `/dashboard` and `/notes` to authenticated, verified institutional users.
- **Personal Notes CRUD:** Create, read, update, and delete personal notes stored in Firestore, strictly isolated per user UID.
- **Responsive ShadCN/ui Interface:** Built with Tailwind CSS and ShadCN/ui components (`Button`, `Card`, `Input`, `Textarea`, `Alert`) with active route highlighting and mobile/desktop responsiveness.

---

## Tech Stack

- **Frontend:** React, Vite, React Router DOM
- **UI & Styling:** Tailwind CSS, ShadCN/ui, Lucide React
- **Backend & Hosting:** Firebase Authentication, Cloud Firestore, Vercel

---

## Route Structure

| Path | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Landing page introducing Campus Workspace with sign-in and registration links |
| `/login` | Public | Institutional user sign-in page |
| `/register` | Public | Institutional user registration page with email verification |
| `/dashboard` | Protected | Private workspace overview showing user welcome message, total notes count, and recent notes |
| `/notes` | Protected | Personal notes management page (Add, View, Edit, Delete) |
| `*` | Public | 404 Not Found fallback page |

---

## Firestore Data Model

- **Collection:** `notes`
- **Document Fields:**
  - `title` (`string`) — Note title
  - `content` (`string`) — Note body text
  - `userId` (`string`) — Firebase Authentication UID of the note owner
  - `createdAt` (`timestamp`) — Firestore server timestamp

---

## Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd campus-workspace
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Firebase Web App credentials:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

---

## Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isValidCampusUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.matches('.*\\.ac\\.bd$|.*@ac\\.bd$');
    }

    match /notes/{noteId} {
      allow read, update, delete: if isValidCampusUser()
        && resource.data.userId == request.auth.uid;

      allow create: if isValidCampusUser()
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.title is string
        && request.resource.data.content is string;
    }
  }
}
```
