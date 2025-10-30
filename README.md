# Swipe App

A React application with routing for product review and management.

## Features

- React Router v6 for navigation
- Five main routes:
  - `/` - Home (MainPage)
  - `/swipe` - Swipe List Page
  - `/review` - Review List Page
  - `/add-product` - Add Product Page
  - `/lists` - Lists Page
- Functional components with React hooks
- Navigation bar for easy route switching

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Testing Navigation

Click on any navigation link in the top menu to navigate between routes. Each page displays its component name as a heading.

## Project Structure

```
swipe_/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── MainPage.js
│   │   ├── SwipeListPage.js
│   │   ├── ReviewListPage.js
│   │   ├── AddProductPage.js
│   │   └── ListsPage.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (one-way operation)
# swipe_app
