# React Demo App

##  Overview

This project is a React web application developed as a technical interview task.  
It demonstrates the use of modern React practices including:

- Functional Components
- React Hooks
- Context API for state management
- API integration
- Responsive UI with Tailwind CSS

The application opens directly on the Explorer and contains two main pages:

1. Main Page (Explorer with Search)
2. Detail Page


##  Technologies Used

- React (Vite)
- React Router DOM
- Context API
- Tailwind CSS
- Vitest
- React Testing Library
- Public REST API (iTunes Search API)


##  Main Page (Explorer)

- Fetches music data from a public API
- Displays results in a responsive grid
- Includes a debounced search input
- Loading and error states handled properly
- Clicking an item navigates to the Detail Page


##  Detail Page

- Fetches detailed information using the item ID
- Displays:
  - Album cover (high resolution)
  - Title
  - Artist
  - Album
  - Genre
  - Duration
  - Audio preview
- Responsive layout (desktop & mobile)
- Cinematic blurred background using album artwork


##  Architectural Decisions

- Context API is used to manage global search state.
- The Detail page performs its own API fetch to ensure it works even on page refresh.
- Debouncing is implemented to prevent excessive API calls.
- Components are modular and separated by responsibility.

## Testing

Run `npm test -- --run` to verify that the Explorer opens without signing in from both `/` and `/explorer`.
