# Database Documentation for Web Casino Application

## Overview
This document provides information about the database setup and usage for the Web Casino Application. The database is designed to store player data, game statistics, and other relevant information necessary for the functioning of the casino application.

## Database Schema
The database schema is defined in the `schema.sql` file located in the same directory. It includes the necessary tables and relationships to manage player information and game records.

## Setup Instructions
1. **Database Creation**: Create a new database for the application using your preferred database management system (e.g., MySQL, PostgreSQL).
2. **Run Schema**: Execute the `schema.sql` file to set up the required tables and relationships in your database.
3. **Configuration**: Update the `application.properties` file in the backend to include your database connection details.

## Usage
- The application interacts with the database through the `PlayerRepository` class in the backend, which handles all database operations related to player data.
- Ensure that the database is running and accessible before starting the backend application.

## Additional Information
For further details on the database structure and queries, refer to the `schema.sql` file and the backend service documentation.