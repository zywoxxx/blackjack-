package com.casino.game.impl;

import com.casino.game.AbstractCasinoGame;
import com.casino.model.*;
import org.springframework.stereotype.Component;

/**
 * Implementación del juego Blackjack
 */
@Component("blackjack")
public class BlackjackGame extends AbstractCasinoGame {
    
    private static final String GAME_NAME = "Blackjack";
    private static final int TARGET_SCORE = 21;
    private GameRequest currentGameRequest;
    
    @Override
    public GameResult playGame(GameRequest gameRequest) {
        this.currentGameRequest = gameRequest; // Almacenar la referencia
        
        if (!isValidMove(gameRequest)) {
            return new GameResult(GAME_NAME, "INVALID", 0, "Movimiento inválido");
        }
        
        String action = (String) gameRequest.getGameSpecificData();
        
        switch (action.toLowerCase()) {
            case "hit":
                return handleHit();
            case "stand":
                return handleStand();
            case "newgame":
                return startNewGame();
            default:
                return new GameResult(GAME_NAME, "INVALID", 0, "Acción no reconocida");
        }
    }
    
    @Override
    protected void onGameInitialized() {
        // Repartir cartas iniciales
        dealCardToPlayer();
        dealCardToPlayer();
        dealCardToDealer();
        dealCardToDealer();
    }
    
    @Override
    protected boolean isValidGameSpecificMove(GameRequest gameRequest) {
        Object actionObj = gameRequest.getGameSpecificData();
        if (!(actionObj instanceof String)) return false;
        
        String action = ((String) actionObj).toLowerCase();
        return action.equals("hit") || action.equals("stand") || action.equals("newgame");
    }
    
    private GameResult startNewGame() {
        resetGame();
        initializeGame(currentPlayer);
        
        BlackjackGameData gameData = new BlackjackGameData();
        gameData.setPlayerCards(playerCards);
        gameData.setDealerCards(dealerCards);
        gameData.setPlayerScore(calculatePlayerCardValue());
        gameData.setDealerScore(calculateDealerCardValue());
        
        GameResult result = new GameResult(GAME_NAME, "PLAYING", 0, "Nuevo juego iniciado");
        result.setGameData(gameData);
        
        // Verificar blackjack natural
        if (calculatePlayerCardValue() == TARGET_SCORE) {
            return handleBlackjack();
        }
        
        return result;
    }
    
    private GameResult handleHit() {
        dealCardToPlayer();
        int playerScore = calculatePlayerCardValue();
        
        BlackjackGameData gameData = createGameData();
        
        if (playerScore > TARGET_SCORE) {
            gameStatus = "FINISHED";
            return new GameResult(GAME_NAME, "LOSE", -currentGameRequest.getBetAmount(), 
                                "¡Te pasaste! Puntuación: " + playerScore);
        } else if (playerScore == TARGET_SCORE) {
            return handleStand(); // Automáticamente se planta en 21
        }
        
        GameResult result = new GameResult(GAME_NAME, "PLAYING", 0, 
                                         "Carta repartida. Puntuación: " + playerScore);
        result.setGameData(gameData);
        return result;
    }
    
    private GameResult handleStand() {
        // El dealer juega
        while (calculateDealerCardValue() < 17) {
            dealCardToDealer();
        }
        
        int playerScore = calculatePlayerCardValue();
        int dealerScore = calculateDealerCardValue();
        
        gameStatus = "FINISHED";
        BlackjackGameData gameData = createGameData();
        
        String result;
        int scoreChange;
        String message;
        
        if (dealerScore > TARGET_SCORE) {
            result = "WIN";
            scoreChange = currentGameRequest.getBetAmount();
            message = "¡Ganaste! El dealer se pasó con " + dealerScore;
        } else if (playerScore > dealerScore) {
            result = "WIN";
            scoreChange = currentGameRequest.getBetAmount();
            message = "¡Ganaste! " + playerScore + " vs " + dealerScore;
        } else if (playerScore < dealerScore) {
            result = "LOSE";
            scoreChange = -currentGameRequest.getBetAmount();
            message = "Perdiste. " + playerScore + " vs " + dealerScore;
        } else {
            result = "DRAW";
            scoreChange = 0;
            message = "Empate. " + playerScore + " vs " + dealerScore;
        }
        
        GameResult gameResult = new GameResult(GAME_NAME, result, scoreChange, message);
        gameResult.setGameData(gameData);
        return gameResult;
    }
    
    private GameResult handleBlackjack() {
        gameStatus = "FINISHED";
        BlackjackGameData gameData = createGameData();
        
        GameResult result = new GameResult(GAME_NAME, "BLACKJACK", 
                                         (int)(currentGameRequest.getBetAmount() * 1.5), 
                                         "¡BLACKJACK! ¡Felicidades!");
        result.setGameData(gameData);
        return result;
    }
    
    private BlackjackGameData createGameData() {
        BlackjackGameData gameData = new BlackjackGameData();
        gameData.setPlayerCards(playerCards);
        gameData.setDealerCards(dealerCards);
        gameData.setPlayerScore(calculatePlayerCardValue());
        gameData.setDealerScore(calculateDealerCardValue());
        gameData.setGameStatus(gameStatus);
        return gameData;
    }
    
    @Override
    public String getGameName() {
        return GAME_NAME;
    }
    
    @Override
    public String getGameRules() {
        return "Objetivo: Acercarse lo más posible a 21 sin pasarse. " +
               "Las cartas valen su número, J/Q/K valen 10, As vale 1 u 11. " +
               "El dealer debe pedir carta hasta tener 17 o más.";
    }
    
    @Override
    public int calculateScore(Object gameData) {
        if (gameData instanceof BlackjackGameData) {
            return ((BlackjackGameData) gameData).getPlayerScore();
        }
        return calculatePlayerCardValue();
    }
    
    // Clase para datos específicos del Blackjack
    public static class BlackjackGameData {
        private java.util.List<Card> playerCards;
        private java.util.List<Card> dealerCards;
        private int playerScore;
        private int dealerScore;
        private String gameStatus;
        
        // Getters and Setters
        public java.util.List<Card> getPlayerCards() { return playerCards; }
        public void setPlayerCards(java.util.List<Card> playerCards) { this.playerCards = playerCards; }
        
        public java.util.List<Card> getDealerCards() { return dealerCards; }
        public void setDealerCards(java.util.List<Card> dealerCards) { this.dealerCards = dealerCards; }
        
        public int getPlayerScore() { return playerScore; }
        public void setPlayerScore(int playerScore) { this.playerScore = playerScore; }
        
        public int getDealerScore() { return dealerScore; }
        public void setDealerScore(int dealerScore) { this.dealerScore = dealerScore; }
        
        public String getGameStatus() { return gameStatus; }
        public void setGameStatus(String gameStatus) { this.gameStatus = gameStatus; }
    }
}
