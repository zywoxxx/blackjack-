package com.casino.game;

import com.casino.model.*;
import com.casino.service.DeckService;
import org.springframework.beans.factory.annotation.Autowired;

import javax.annotation.PostConstruct;
import java.util.List;
import java.util.ArrayList;

/**
 * Clase base abstracta que implementa funcionalidad común para todos los juegos de casino
 */
public abstract class AbstractCasinoGame implements CasinoGame {
    
    @Autowired
    protected DeckService deckService;
    
    protected Player currentPlayer;
    protected List<Card> playerCards;
    protected List<Card> dealerCards;
    protected String gameStatus; // "PLAYING", "FINISHED", "WAITING"
    
    @PostConstruct
    public void init() {
        this.playerCards = new ArrayList<>();
        this.dealerCards = new ArrayList<>();
        this.gameStatus = "WAITING";
    }
    
    @Override
    public void initializeGame(Player player) {
        this.currentPlayer = player;
        this.playerCards.clear();
        this.dealerCards.clear();
        this.gameStatus = "PLAYING";
        onGameInitialized();
    }
    
    @Override
    public void resetGame() {
        this.playerCards.clear();
        this.dealerCards.clear();
        this.gameStatus = "WAITING";
        this.currentPlayer = null;
        onGameReset();
    }
    
    @Override
    public Object getGameState() {
        GameState state = new GameState();
        state.setPlayerCards(new ArrayList<>(playerCards));
        state.setDealerCards(new ArrayList<>(dealerCards));
        state.setGameStatus(gameStatus);
        state.setCurrentPlayer(currentPlayer);
        return state;
    }
    
    @Override
    public boolean isValidMove(GameRequest gameRequest) {
        if (currentPlayer == null) return false;
        if (!gameStatus.equals("PLAYING")) return false;
        if (!currentPlayer.getId().toString().equals(gameRequest.getPlayerId())) return false;
        
        return isValidGameSpecificMove(gameRequest);
    }
    
    // Métodos protegidos para que las subclases los implementen
    
    /**
     * Se ejecuta cuando el juego se inicializa
     * Las subclases pueden sobrescribir este método para lógica específica
     */
    protected void onGameInitialized() {
        // Implementación por defecto vacía
    }
    
    /**
     * Se ejecuta cuando el juego se reinicia
     * Las subclases pueden sobrescribir este método para lógica específica
     */
    protected void onGameReset() {
        // Implementación por defecto vacía
    }
    
    /**
     * Valida movimientos específicos del juego
     * @param gameRequest La solicitud de juego
     * @return true si el movimiento es válido para este juego específico
     */
    protected abstract boolean isValidGameSpecificMove(GameRequest gameRequest);
    
    /**
     * Reparte una carta al jugador
     */
    protected void dealCardToPlayer() {
        if (deckService != null) {
            Card card = deckService.dealCard();
            playerCards.add(card);
        }
    }
    
    /**
     * Reparte una carta al dealer
     */
    protected void dealCardToDealer() {
        if (deckService != null) {
            Card card = deckService.dealCard();
            dealerCards.add(card);
        }
    }
    
    /**
     * Calcula el valor de las cartas del jugador
     * @return El valor total de las cartas
     */
    protected int calculatePlayerCardValue() {
        return calculateCardValue(playerCards);
    }
    
    /**
     * Calcula el valor de las cartas del dealer
     * @return El valor total de las cartas
     */
    protected int calculateDealerCardValue() {
        return calculateCardValue(dealerCards);
    }
    
    /**
     * Calcula el valor de una lista de cartas
     * @param cards Las cartas a evaluar
     * @return El valor total
     */
    protected int calculateCardValue(List<Card> cards) {
        int value = 0;
        int aces = 0;
        
        for (Card card : cards) {
            String rank = card.getRank();
            if (rank.equals("Jack") || rank.equals("Queen") || rank.equals("King")) {
                value += 10;
            } else if (rank.equals("Ace")) {
                aces++;
                value += 11;
            } else {
                value += Integer.parseInt(rank);
            }
        }
        
        // Ajustar ases si el valor es mayor a 21
        while (value > 21 && aces > 0) {
            value -= 10;
            aces--;
        }
        
        return value;
    }
    
    // Clase interna para el estado del juego
    public static class GameState {
        private List<Card> playerCards;
        private List<Card> dealerCards;
        private String gameStatus;
        private Player currentPlayer;
        
        // Getters and Setters
        public List<Card> getPlayerCards() { return playerCards; }
        public void setPlayerCards(List<Card> playerCards) { this.playerCards = playerCards; }
        
        public List<Card> getDealerCards() { return dealerCards; }
        public void setDealerCards(List<Card> dealerCards) { this.dealerCards = dealerCards; }
        
        public String getGameStatus() { return gameStatus; }
        public void setGameStatus(String gameStatus) { this.gameStatus = gameStatus; }
        
        public Player getCurrentPlayer() { return currentPlayer; }
        public void setCurrentPlayer(Player currentPlayer) { this.currentPlayer = currentPlayer; }
    }
}
