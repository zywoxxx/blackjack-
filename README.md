# Web Casino Application - Frontend

This is the frontend part of the Web Casino Application, built using React. The application provides an interactive user interface for players to engage with various casino games.

## Project Structure

- **src/**: Contains the source code for the React application.
  - **components/**: Contains React components for the application.
    - `CasinoTable.jsx`: Renders the casino table UI and handles user interactions.
    - `PlayerStats.jsx`: Displays the statistics of the players.
  - **api/**: Contains functions for making API calls to the backend.
    - `casinoApi.js`: Functions like `fetchPlayerStats` and `playGame` for interacting with the backend.
  - `App.jsx`: The main application component that integrates the casino table and player stats components.
  - `index.js`: The entry point of the React application that renders the `App` component into the DOM.
  
- **public/**: Contains public assets for the application.
  - `index.html`: The main HTML file for the React application.

- **package.json**: Configuration file for npm, listing dependencies and scripts for the frontend project.

## Getting Started

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd web-casino-app/frontend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm start
   ```

The application will be available at `http://localhost:3000`.

## API Integration

The frontend communicates with the backend through RESTful APIs. Ensure that the backend server is running to fetch player stats and play games.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.