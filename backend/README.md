# Web Casino Application - Backend Documentation

## Overview
This document provides an overview of the backend structure and functionality of the Web Casino Application. The backend is built using Java and follows a layered architecture consisting of the API layer, business logic layer, and data access layer.

## Project Structure
The backend is organized as follows:

```
backend
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com
│   │   │       └── casino
│   │   │           ├── api
│   │   │           │   └── CasinoController.java
│   │   │           ├── model
│   │   │           │   └── Card.java
│   │   │           ├── service
│   │   │           │   └── GameService.java
│   │   │           └── repository
│   │   │               └── PlayerRepository.java
│   │   └── resources
│   │       └── application.properties
├── pom.xml
└── README.md
```

## Components

### 1. API Layer
- **CasinoController.java**: This class handles API requests related to casino operations. It includes methods such as:
  - `getPlayerStats`: Retrieves statistics for a specific player.
  - `playGame`: Initiates a game for the player.
  - `getCard`: Deals a card to the player.

### 2. Business Logic Layer
- **GameService.java**: This class contains the core business logic for the casino game. Key methods include:
  - `startGame`: Initializes a new game session.
  - `dealCard`: Deals a card to the player.
  - `calculateScore`: Computes the player's score based on the cards dealt.

### 3. Data Access Layer
- **PlayerRepository.java**: This class manages interactions with the database for player data. It includes methods such as:
  - `savePlayer`: Saves a new player to the database.
  - `getPlayerById`: Retrieves player information by ID.
  - `updatePlayerScore`: Updates the score of a player.

## Configuration
- **application.properties**: This file contains configuration settings for the application, including database connection details and server port settings.

## Build and Dependencies
- **pom.xml**: This file is the Maven configuration file that lists all dependencies required for the backend application.

## Getting Started
To run the backend application, ensure you have Java and Maven installed. Clone the repository, navigate to the backend directory, and use the following command to build and run the application:

```
mvn spring-boot:run
```

## Conclusion
This backend documentation serves as a guide for developers working on the Web Casino Application. For further details on the frontend or database components, please refer to their respective documentation files.