# Todo List

A React todo list app for creating, editing, completing, sorting, searching, and filtering tasks. It includes login and logout, protected routes, and a profile page with todo statistics. Styled with CSS Modules and designed to work on mobile, tablet, and desktop.

## Live Demo

Add your deployed link here if you deploy: `[https://your-app.vercel.app](https://todo-list-psi-umber-20.vercel.app)`

## Screenshots

![Todos page on desktop](./screenshots/desktop.png)
![Todos page on mobile](./screenshots/mobile.png)

## Features

- Add, edit, and complete todos
- Sort by created date or title, ascending or descending
- Search todos by title with debounced input
- Filter by status (all, active, completed) with shareable URLs
- Pagination
- Login, logout, and protected routes
- Profile page with todo statistics
- Input validation with a 100 character limit and clear error messages
- Loading, error, and empty states
- Responsive and keyboard accessible

## Technologies Used

- React 19
- React Router
- Vite
- CSS Modules
- ESLint

## Getting Started

### Prerequisites

- Node.js 20.19 or newer
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/VictorAcuna04/todo-list.git
   ```

2. Go into the project folder:

   ```bash
   cd todo-list
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:5173 in your browser.

## Available Scripts

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Starts the Vite development server       |
| `npm run build`   | Creates a production build in `dist`     |
| `npm run preview` | Serves the production build locally      |
| `npm run lint`    | Runs ESLint on the project               |

## Design Decisions

- **CSS Modules** keep styles scoped to each component, so class names never conflict.
- **Design tokens** in `index.css` (colors, spacing, type sizes, radius) keep the look consistent. Blue is the primary action color, amber is used for focus indicators, red for errors, and green for completed items.
- **Accessibility:** visible focus outlines, labeled inputs, error messages announced with `role="alert"`, buttons and controls at least 44px tall, and reduced motion respected.
- **Shared styles:** buttons, form fields, and messages are styled once and reused across components.

## Future Improvements

- Delete todos
- Dark mode toggle
- Unit tests with Vitest and React Testing Library
- Drag and drop reordering
- Progressive Web App support

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file.

## Contact

- GitHub: [VictorAcuna04](https://github.com/VictorAcuna04)
- LinkedIn: [victor-acuna](https://linkedin.com/in/victor-acuna)
