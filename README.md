# Recipe Explorer 🍳

A beautiful, modern web application for discovering and saving your favorite recipes from around the world.

## 🎯 What This App Does

Recipe Explorer is a simple yet elegant recipe browsing application that allows users to:

- Browse random recipes from TheMealDB API
- Search for specific recipes by name
- View detailed recipe information including ingredients and instructions
- Save favorite recipes for quick access
- Remove recipes from favorites

## 🛠️ Tech Stack

- **React** - Frontend framework for building the user interface
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for responsive styling
- **shadcn/ui** - High-quality, accessible UI components
- **React Query** - Data synchronization for React applications
- **TheMealDB API** - Free recipe database API

## 🚀 How to Run Locally

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**

```sh
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

2. **Install dependencies**

```sh
npm install
```

3. **Start the development server**

```sh
npm run dev
```

4. **Open your browser**
   Navigate to `http://localhost:8080` to view the app

## 📱 Features

- **Browse Recipes**: View a curated selection of random recipes from around the world
- **Search Functionality**: Find specific recipes by searching for ingredients or dish names
- **Recipe Details**: View comprehensive recipe information including:
  - Ingredients list with measurements
  - Step-by-step cooking instructions
  - Recipe category and cuisine type
  - Video tutorial links (when available)
- **Favorites System**:
  - Add recipes to your favorites with one click
  - View all your saved recipes in a dedicated tab
  - Remove recipes from favorites easily
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices

## 🧩 Project Structure

```
src/
├── components/
│   ├── ui/            # Reusable UI components (buttons, cards, etc.)
│   ├── RecipeCard.jsx # Recipe card component for grid display
│   └── RecipeDetail.jsx # Modal component for detailed recipe view
├── pages/
│   └── Index.jsx      # Main page with all app logic
├── hooks/
│   └── use-toast.js   # Toast notification hook
├── lib/
│   └── utils.js       # Utility functions
├── App.jsx           # Root component with routing
├── index.css         # Global styles and design system
└── main.jsx         # Application entry point
```

## 💡 Approach & Logic

### State Management

The app uses React's built-in `useState` and `useEffect` hooks for state management:

- `recipes`: Stores the current list of recipes to display
- `favorites`: Stores user's favorite recipes (persisted in component state)
- `searchQuery`: Tracks the current search term
- `selectedRecipe`: Stores the recipe being viewed in detail

### API Integration

The app integrates with TheMealDB API using the Fetch API:

- **Random Recipes**: Fetches 8 random recipes on initial load
- **Search**: Searches recipes by name when user enters a query
- **Recipe Details**: Fetches full recipe information when user clicks on a card

### User Experience

- **Loading States**: Shows loading indicators during API calls
- **Error Handling**: Displays toast notifications for errors
- **Success Feedback**: Shows confirmation when adding/removing favorites
- **Responsive Grid**: Adapts layout based on screen size (1-4 columns)

### Design System

The app uses a cohesive design system with:

- Warm color palette to evoke appetite and warmth
- Card-based layout for visual hierarchy
- Smooth animations and transitions for polished UX
- Semantic color tokens for consistency

## 🎨 Key Components

1. **RecipeCard**: Displays recipe thumbnail, title, category, and favorite button
2. **RecipeDetail**: Modal dialog showing full recipe details with ingredients and instructions
3. **Search Bar**: Allows users to search for recipes by name
4. **Tabs**: Switches between "Browse" and "Favorites" views

## 📝 Notes

- This is a frontend-only application with no backend or database
- Favorites are stored in component state and will reset on page refresh
- The app uses TheMealDB's free API tier (no authentication required)
- All styling is done with Tailwind CSS using semantic design tokens

## 🔗 Useful Links

- [TheMealDB API Documentation](https://www.themealdb.com/api.php)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
