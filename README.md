# Togetherly — Small Actions. Stronger Communities.

Togetherly is a community-driven event platform that helps people discover local initiatives, connect with others, and take part in meaningful social activities. Users can explore upcoming events, join causes they care about, and create initiatives to bring positive change to their communities.

## Live Site

**Client Application:** `https://togetherly-gamma.vercel.app/`  
> Replace this placeholder with your deployed client-side URL before publishing this README.

## Features

- **Explore Upcoming Events:** Browse community initiatives and discover opportunities to volunteer, connect, and contribute.
- **Search and Filter Events:** Find events by title and filter them by categories such as Donation, Cleanup, Plantation, Education, Food Drive, and more.
- **Event Details:** Open an individual event page to view its information and decide whether to participate.
- **Create an Event:** Authenticated users can publish community events with a title, category, date, location, image, and description.
- **Join or Leave Events:** Sign in to join an event or leave an event you have already joined.
- **Joined Events:** View the events you have joined in one place.
- **Manage Your Events:** Access your created events and use the available edit and delete actions.
- **Secure Authentication:** Sign up and sign in with email and password, with Google sign-in support.
- **Light and Dark Themes:** Switch between light and dark mode for a comfortable browsing experience.
- **Responsive Interface:** Use the platform across desktop, tablet, and mobile screen sizes.

## Technology Stack

### Client

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) and Base UI components
- [Better Auth](https://www.better-auth.com/) for authentication
- [Sonner](https://sonner.emilkowal.ski/) for toast notifications

### Server and Database

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [JOSE](https://github.com/panva/jose) for JWT verification

## Project Structure

The application is split into two separately deployable parts:

```text
Togetherly/
├── togetherly-client/   # Next.js frontend and Better Auth configuration
└── togetherly-server/   # Express API and MongoDB integration
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- A MongoDB database
- Google OAuth credentials (for Google sign-in)

### 1. Set Up the Server

Go to the server directory:

```bash
cd togetherly-server
npm install
```

Create a `.env` file in the server directory and add:

```env
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
PORT=5000
```

Start the API server:

```bash
node index.js
```

The API will run at `http://localhost:5000` by default.

### 2. Set Up the Client

Open another terminal and go to the client directory:

```bash
cd togetherly-client
npm install
```

Create a `.env.local` file in the client directory and add:

```env
BETTER_AUTH_SECRET=your_secure_auth_secret
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Client Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server. |
| `npm run build` | Creates a production build. |
| `npm run start` | Starts the production server after building. |
| `npm run lint` | Runs ESLint. |

## Environment Variables

Keep all secrets in environment files or your deployment provider's environment variable settings. Never commit real credentials to GitHub.

For production deployment, configure the client and server environment variables with the deployed URLs. In particular, `NEXT_PUBLIC_API_URL` must point to the deployed Express API, while `BETTER_AUTH_URL` and the server's `CLIENT_URL` must point to the deployed client application.

## Deployment

The client and server are designed to be deployed separately. Deploy the Next.js client and Express API, configure the production environment variables for both, and make sure your MongoDB deployment accepts connections from the server hosting environment.

---

Built to bring people together through small actions and stronger communities. 🌱
