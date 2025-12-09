package com.casino.model;

public class GameResult {
    private String gameType;
    private String result; // WIN, LOSE, DRAW
    private int scoreChange;
    private String message;
    private Object gameData; // Datos específicos del juego
    
    public GameResult() {}
    
    public GameResult(String gameType, String result, int scoreChange, String message) {
        this.gameType = gameType;
        this.result = result;
        this.scoreChange = scoreChange;
        this.message = message;
    }

    // Getters and Setters
    public String getGameType() { return gameType; }
    public void setGameType(String gameType) { this.gameType = gameType; }
    
    public String getResult() { return result; }
    public void setResult(String result) { this.result = result; }
    
    public int getScoreChange() { return scoreChange; }
    public void setScoreChange(int scoreChange) { this.scoreChange = scoreChange; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public Object getGameData() { return gameData; }
    public void setGameData(Object gameData) { this.gameData = gameData; }
}
