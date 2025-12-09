package com.casino.game;

import com.casino.model.*;
import java.util.List;

/**
 * Interfaz base para todos los juegos de casino
 * Define los métodos comunes que debe implementar cada juego
 */
public interface CasinoGame {
    
    /**
     * Inicializa el juego para un jugador específico
     * @param player El jugador que va a jugar
     */
    void initializeGame(Player player);
    
    /**
     * Procesa una jugada del juego
     * @param gameRequest La solicitud de juego con datos específicos
     * @return El resultado del juego
     */
    GameResult playGame(GameRequest gameRequest);
    
    /**
     * Reinicia el juego a su estado inicial
     */
    void resetGame();
    
    /**
     * Obtiene el estado actual del juego
     * @return Objeto con el estado del juego
     */
    Object getGameState();
    
    /**
     * Valida si una jugada es válida según las reglas del juego
     * @param gameRequest La solicitud de juego a validar
     * @return true si la jugada es válida, false en caso contrario
     */
    boolean isValidMove(GameRequest gameRequest);
    
    /**
     * Obtiene el nombre del juego
     * @return El nombre del juego
     */
    String getGameName();
    
    /**
     * Obtiene las reglas del juego
     * @return String con las reglas del juego
     */
    String getGameRules();
    
    /**
     * Calcula la puntuación final del juego
     * @param gameData Los datos del juego
     * @return La puntuación calculada
     */
    int calculateScore(Object gameData);
}
