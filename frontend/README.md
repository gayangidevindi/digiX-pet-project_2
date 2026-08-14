# digiX - Frontend (React)

This is the frontend application for the digiX pet project. It was bootstrapped with Create React App and provides the user interface for the project.

## Project overview

The frontend is a single-page React application (ES6+) that renders the UI and communicates with a backend API when available. The UI is built using plain CSS and standard HTML5 markup.

## Technologies

- JavaScript (ES6+)
- React (Create React App)
- HTML5
- CSS3
- Node.js & npm (for development and build)
- Optional: yarn

The repository language breakdown is primarily JavaScript and CSS with a small amount of HTML.

## Prerequisites

- Node.js (recommended >= 14)
- npm (recommended >= 6) or yarn

## Getting started (development)

1. Clone the repository:

   git clone https://github.com/gayangidevindi/digiX-pet-project_2.git

2. Change to the frontend directory:

   cd digiX-pet-project_2/frontend

3. Install dependencies:

   npm install

   or

   yarn install

4. Start the development server:

   npm start

   Then open http://localhost:3000 in your browser. The app will reload when you make changes.

## Available scripts

- `npm start` — Runs the app in development mode.
- `npm test` — Launches the test runner (Create React App default setup).
- `npm run build` — Builds the app for production into the `build/` folder.
- `npm run eject` — Ejects Create React App configuration (one-way operation).

Refer to the Create React App docs for more details: https://facebook.github.io/create-react-app/docs/getting-started

## Environment variables

If the frontend communicates with a backend API, create a `.env` file in the `frontend/` folder and add variables prefixed with `REACT_APP_`. Example:

REACT_APP_API_URL=https://api.example.com

After creating or changing `.env`, restart the dev server.

## Project structure (typical)

- `public/` — static assets and `index.html`
- `src/` — application source code
  - `index.js` — app entry
  - `App.js` — top-level component
  - `components/` — reusable components
  - `pages/` — page-level components
  - `styles/` — CSS files

Adjust the structure above if your repository differs.

## Testing

This project uses Create React App's default testing tools (Jest + React Testing Library). Run `npm test` to launch the test runner.

## Building for production

Run `npm run build` to create an optimized production build in the `build/` folder. The build output is minified and filenames include content hashes for caching.

## Deployment

You can deploy the `build/` folder to any static host (Netlify, Vercel, GitHub Pages, AWS S3, etc.). See the CRA deployment guide for tips.

## Troubleshooting

- If `npm start` or `npm run build` fails, try removing `node_modules` and lockfiles (`package-lock.json` or `yarn.lock`) and reinstalling dependencies.
- Ensure your Node.js and npm versions match the project's requirements.

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repository
2. Create a feature branch
3. Make changes and add tests where appropriate
4. Open a pull request describing your changes

## License & contact

Add your project license here (for example, MIT) and link to your GitHub profile or contact information.

---

This README was updated to include technologies, setup instructions, and development notes for the frontend. Update any backend-specific settings and env examples to match your actual configuration.
