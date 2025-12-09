package com.casino.model;

public class GameRequest {
    private String playerId;
    private String gameType;
    private int betAmount;
    private Object gameSpecificData; // Datos específicos para cada juego
    
    public GameRequest() {}
    
    public GameRequest(String playerId, String gameType, int betAmount) {
        this.playerId = playerId;
        this.gameType = gameType;
        this.betAmount = betAmount;
    }

    // Getters and Setters
    public String getPlayerId() { return playerId; }
    public void setPlayerId(String playerId) { this.playerId = playerId; }
    
    public String getGameType() { return gameType; }
    public void setGameType(String gameType) { this.gameType = gameType; }
    
    public int getBetAmount() { return betAmount; }
    public void setBetAmount(int betAmount) { this.betAmount = betAmount; }
    
    public Object getGameSpecificData() { return gameSpecificData; }
    public void setGameSpecificData(Object gameSpecificData) { this.gameSpecificData = gameSpecificData; }
}
