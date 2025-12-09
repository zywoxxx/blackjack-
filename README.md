# Web Casino Application

## Overview
The Web Casino Application is a multi-layered web application that combines a Java backend, a React frontend, and a database to provide an interactive casino gaming experience. The application is designed to manage card functionality, track player actions, and display player statistics in a user-friendly interface.

## Project Structure
The project is organized into three main layers:

1. **Backend**: 
   - Built using Java, this layer handles business logic and API requests.
   - Key components include:
     - `CasinoController`: Manages API requests related to casino operations.
     - `Card`: Represents a card in the game with properties like suit and rank.
     - `GameService`: Contains the business logic for the casino game.
     - `PlayerRepository`: Manages database interactions for player data.

2. **Frontend**: 
   - Developed using React, this layer provides a dynamic user interface.
   - Key components include:
     - `CasinoTable`: Renders the casino table UI and handles user interactions.
     - `PlayerStats`: Displays player statistics.
     - API integration for backend communication.

3. **Database**: 
   - Contains the SQL schema for managing player data and game statistics.

## Technologies Used
- **Backend**: Java, Spring Boot, Maven
- **Frontend**: React, JavaScript, HTML, CSS
- **Database**: SQL (MySQL, PostgreSQL, etc.) 
## Setup Instructions
### Backend
1. Navigate to the `backend` directory.
2. Ensure you have Maven installed.
3. Run `mvn clean install` to build the project.
4. Configure the `application.properties` file with your database connection details.
5. Start the application using `mvn spring-boot:run`.

### Frontend
1. Navigate to the `frontend` directory.
2. Ensure you have Node.js and npm installed.
3. Run `npm install` to install dependencies.
4. Start the application using `npm start`.

### Database
1. Execute the `schema.sql` file in your SQL database to set up the necessary tables and relationships.

## API Endpoints
- `GET /api/player/stats`: Retrieve player statistics.
- `POST /api/game/play`: Play a game and get results.
- `GET /api/card`: Get a card from the deck.

## Contribution
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.