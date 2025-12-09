package com.casino.service;

import com.casino.model.Player;
import com.casino.model.PlayerStats;
import com.casino.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PlayerService {
    
    @Autowired
    private PlayerRepository playerRepository;
    
    public Player findById(Long id) {
        return playerRepository.findById(id).orElse(null);
    }
    
    public Player save(Player player) {
        return playerRepository.save(player);
    }
    
    public PlayerStats getPlayerStats(String playerId) {
        try {
            Player player = findById(Long.parseLong(playerId));
            if (player == null) {
                return null;
            }
            
            PlayerStats stats = new PlayerStats(playerId, player.getUsername(), player.getScore());
            // Aquí puedes agregar más lógica para calcular estadísticas desde la base de datos
            stats.setGamesPlayed(0); // TODO: implementar consulta real
            stats.setGamesWon(0);    // TODO: implementar consulta real
            stats.setGamesLost(0);   // TODO: implementar consulta real
            stats.setFavoriteGame("Blackjack"); // TODO: implementar consulta real
            
            return stats;
        } catch (Exception e) {
            return null;
        }
    }
}
