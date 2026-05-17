# CV Project - Express & EJS

A professional CV website built with Node.js, Express, and EJS templating engine.

## Project Structure

```
cv-project/
├── data/
│   └── cv.json                # CV data in JSON format
│
├── public/
│   ├── style.css              # Styling
│   ├── carousel.js            # Image carousel functionality
│   └── images/                # CV images folder
│
├── views/
│   └── index.ejs              # Main CV template (EJS)
│
├── .gitignore                 # Git ignore file
├── package.json               # Node.js dependencies
├── package-lock.json          # Dependency lock file
└── server.js                  # Express server
```

## Features

- ✅ Server-side rendering with EJS
- ✅ Dynamic data loading from JSON
- ✅ Image carousel with navigation
- ✅ Responsive design
- ✅ Easy to customize

## Installation

1. Navigate to project directory:
```bash
cd cv-project
```

2. Install dependencies:
```bash
npm install
```

## Running Locally

Start the development server:
```bash
npm start
```

Or with auto-reload (requires nodemon):
```bash
npm run dev
```

The server will start at `http://localhost:3000`

## Customizing Your CV

Edit `data/cv.json` to update your information:
- `firstName`, `lastName`, `age`
- `email`, `phone`, `location`, `linkedin`
- `title`, `summary`
- `skills`, `languages`
- `education`, `experience`

## Images

Place your images in `public/images/` folder. Update image names in `public/carousel.js` if needed.

## Deployment to Render.com

1. Push your project to GitHub
2. Go to [render.com](https://render.com/)
3. Create new Web Service
4. Connect your GitHub repository
5. Set Build Command: `npm install`
6. Set Start Command: `npm start`
7. Deploy!

## License

ISC
