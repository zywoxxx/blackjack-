package com.casino.service;

import com.casino.game.CasinoGame;
import com.casino.model.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class GameManagerService {
    
    @Autowired
    private ApplicationContext applicationContext;
    
    @Autowired
    private PlayerService playerService;
    
    // Mapa para mantener las instancias de juegos activos por jugador
    private Map<String, CasinoGame> activeGames = new HashMap<>();
    
    /**
     * Inicia un nuevo juego para un jugador
     */
    public GameResult startGame(String playerId, String gameType) {
        try {
            Player player = playerService.findById(Long.parseLong(playerId));
            if (player == null) {
                return createErrorResult("Jugador no encontrado");
            }
            
            CasinoGame game = createGameInstance(gameType);
            if (game == null) {
                return createErrorResult("Tipo de juego no válido: " + gameType);
            }
            
            game.initializeGame(player);
            activeGames.put(playerId, game);
            
            // Crear request para nuevo juego
            GameRequest newGameRequest = new GameRequest(playerId, gameType, 0);
            newGameRequest.setGameSpecificData("newgame");
            
            return game.playGame(newGameRequest);
            
        } catch (Exception e) {
            return createErrorResult("Error al iniciar el juego: " + e.getMessage());
        }
    }
    
    /**
     * Procesa una jugada
     */
    public GameResult playGame(GameRequest gameRequest) {
        try {
            String playerId = gameRequest.getPlayerId();
            CasinoGame game = activeGames.get(playerId);
            
            if (game == null) {
                return startGame(playerId, gameRequest.getGameType());
            }
            
            GameResult result = game.playGame(gameRequest);
            
            // Si el juego terminó, actualizar el score del jugador
            if ("FINISHED".equals(result.getResult()) || 
                "WIN".equals(result.getResult()) || 
                "LOSE".equals(result.getResult()) ||
                "BLACKJACK".equals(result.getResult())) {
                
                updatePlayerScore(playerId, result.getScoreChange());
                // Opcional: remover el juego activo
                // activeGames.remove(playerId);
            }
            
            return result;
            
        } catch (Exception e) {
            return createErrorResult("Error al procesar la jugada: " + e.getMessage());
        }
    }
    
    /**
     * Obtiene el estado actual del juego de un jugador
     */
    public Object getGameState(String playerId) {
        CasinoGame game = activeGames.get(playerId);
        return game != null ? game.getGameState() : null;
    }
    
    /**
     * Termina el juego activo de un jugador
     */
    public void endGame(String playerId) {
        CasinoGame game = activeGames.get(playerId);
        if (game != null) {
            game.resetGame();
            activeGames.remove(playerId);
        }
    }
    
    /**
     * Obtiene las reglas de un juego específico
     */
    public String getGameRules(String gameType) {
        CasinoGame game = createGameInstance(gameType);
        return game != null ? game.getGameRules() : "Juego no encontrado";
    }
    
    /**
     * Crea una instancia del juego especificado
     */
    private CasinoGame createGameInstance(String gameType) {
        try {
            switch (gameType.toLowerCase()) {
                case "blackjack":
                    return applicationContext.getBean("blackjack", CasinoGame.class);
                case "poker":
                    return applicationContext.getBean("poker", CasinoGame.class);
                case "baccarat":
                    return applicationContext.getBean("baccarat", CasinoGame.class);
                // Agregar más juegos aquí
                default:
                    return null;
            }
        } catch (Exception e) {
            return null;
        }
    }
    
    /**
     * Actualiza el score del jugador
     */
    private void updatePlayerScore(String playerId, int scoreChange) {
        try {
            Player player = playerService.findById(Long.parseLong(playerId));
            if (player != null) {
                player.setScore(player.getScore() + scoreChange);
                playerService.save(player);
            }
        } catch (Exception e) {
            // Log error but don't fail the game
            System.err.println("Error updating player score: " + e.getMessage());
        }
    }
    
    /**
     * Crea un resultado de error
     */
    private GameResult createErrorResult(String message) {
        return new GameResult("ERROR", "ERROR", 0, message);
    }
}
