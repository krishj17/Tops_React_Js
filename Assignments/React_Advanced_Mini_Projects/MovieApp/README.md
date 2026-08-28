# MovieBase

A React movie watchlist application built with Vite, Redux Toolkit, Firebase Authentication, and Cloud Firestore.

Users can register or log in, browse the movies stored in Firestore, add movies to a personal watchlist, and remove saved movies.

## Tech Stack

*   React 19
*   Vite
*   React Router
*   Redux Toolkit and React Redux
*   Firebase Authentication
*   Cloud Firestore
*   Tailwind CSS

## Setup

Install dependencies:

Create a `.env` file in the project root and add your Firebase configuration:

Start the development server:

## Scripts

```
npm run dev      # Start the Vite development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Firestore Data

The home page reads movies from the top-level `movies` collection. Each document should include at least a `title` field.

Each authenticated user's watchlist is stored at:

```
users/{userId}/watchlist/{watchlistId}
```

Watchlist documents use Firebase-generated IDs and contain only:

```
{
  title: "Movie title",
  addedAt: serverTimestamp()
}
```

The generated document ID is used to render and remove the watchlist item.

## Project Structure

```
src/
  components/     Reusable UI components
  features/       Redux slices and Firestore watchlist service
  pages/          Home, watchlist, and authentication pages
  services/       Firebase setup and Redux store
```

```
npm run dev
```

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGE_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

```
npm install
```