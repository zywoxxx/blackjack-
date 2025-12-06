import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/casino';

// Player stats
export const fetchPlayerStats = async (playerId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/player-stats/${playerId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching player stats:', error);
        throw error;
    }
};

// Game management
export const startGame = async (playerId, gameType) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/start-game?playerId=${playerId}&gameType=${gameType}`);
        return response.data;
    } catch (error) {
        console.error('Error starting game:', error);
        throw error;
    }
};

export const playGame = async (gameRequest) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/play`, gameRequest);
        return response.data;
    } catch (error) {
        console.error('Error playing game:', error);
        throw error;
    }
};

export const getGameState = async (playerId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/game-state/${playerId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching game state:', error);
        throw error;
    }
};

export const endGame = async (playerId) => {
    try {
        await axios.post(`${API_BASE_URL}/end-game/${playerId}`);
    } catch (error) {
        console.error('Error ending game:', error);
        throw error;
    }
};

export const getGameRules = async (gameType) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/rules/${gameType}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching game rules:', error);
        throw error;
    }
};

export const getCard = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/card`);
        return response.data;
    } catch (error) {
        console.error('Error fetching card:', error);
        throw error;
    }
};