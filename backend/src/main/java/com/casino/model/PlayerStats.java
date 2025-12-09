package com.casino.model;

public class PlayerStats {
    private String playerId;
    private String username;
    private int totalScore;
    private int gamesPlayed;
    private int gamesWon;
    private int gamesLost;
    private String favoriteGame;
    
    public PlayerStats() {}
    
    public PlayerStats(String playerId, String username, int totalScore) {
        this.playerId = playerId;
        this.username = username;
        this.totalScore = totalScore;
    }

    // Getters and Setters
    public String getPlayerId() { return playerId; }
    public void setPlayerId(String playerId) { this.playerId = playerId; }
    
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    
    public int getTotalScore() { return totalScore; }
    public void setTotalScore(int totalScore) { this.totalScore = totalScore; }
    
    public int getGamesPlayed() { return gamesPlayed; }
    public void setGamesPlayed(int gamesPlayed) { this.gamesPlayed = gamesPlayed; }
    
    public int getGamesWon() { return gamesWon; }
    public void setGamesWon(int gamesWon) { this.gamesWon = gamesWon; }
    
    public int getGamesLost() { return gamesLost; }
    public void setGamesLost(int gamesLost) { this.gamesLost = gamesLost; }
    
    public String getFavoriteGame() { return favoriteGame; }
    public void setFavoriteGame(String favoriteGame) { this.favoriteGame = favoriteGame; }
}
