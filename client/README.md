# ✨ The Cosmos Frontend
### *Where the visuals come to life.*

This directory holds the entire user-facing experience of Virtual Cosmos. It's built with **React**, **Vite**, and **PixiJS** to ensure everything feels fast, responsive, and visually stunning.

---

## 🏗️ What's Inside?

I've organized the code to be modular and easy to navigate:

*   **`src/components`**: This is where the UI lives. 
    *   `Game/`: Everything related to the PixiJS canvas and drawing the explorers.
    *   `Chat/`: The proximity-based messaging interface.
    *   `UI/`: Reusable buttons, modals (like the Username picker), and layout wrappers.
*   **`src/hooks`**: The "brain" of the frontend. I've extracted the complex logic into custom hooks:
    *   `useMovement`: Handles keyboard inputs and local/remote position syncing.
    *   `useProximity`: Calculates the "distance" between you and other explorers to trigger chat rooms.
*   **`src/services`**: Manages the persistent Socket.IO connection.

---

## 🎨 Personalizing the Vibe

Want to change how the Cosmos looks?
- **Colors & Sizes**: Most of the game constants (like the proximity radius or explorer speed) are tucked away in `src/utils/constants.js`. 
- **The Look**: I use **Tailwind CSS** for all the UI elements. You'll find the global styles in `index.css` and component-specific tweaks right in the JSX files.

---

## 🚀 Local Development

To run just the frontend (if you already have the server running):
```bash
npm run dev
```

The app uses **Fast Refresh**, so any changes you make to the components will show up instantly without losing the game state.

---
*Happy Exploring!*
