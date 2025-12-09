package com.casino.api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.casino.model.*;
import com.casino.service.GameManagerService;
import com.casino.service.PlayerService;
import com.casino.service.DeckService;

@RestController
@RequestMapping("/api/casino")
@CrossOrigin(origins = "http://localhost:3000")
public class CasinoController {

    @Autowired
    private GameManagerService gameManagerService;
    
    @Autowired
    private PlayerService playerService;
    
    @Autowired
    private DeckService deckService;

    @GetMapping("/player-stats/{playerId}")
    public PlayerStats getPlayerStats(@PathVariable String playerId) {
        return playerService.getPlayerStats(playerId);
    }

    @PostMapping("/play")
    public GameResult playGame(@RequestBody GameRequest gameRequest) {
        return gameManagerService.playGame(gameRequest);
    }
    
    @PostMapping("/start-game")
    public GameResult startGame(@RequestParam String playerId, @RequestParam String gameType) {
        return gameManagerService.startGame(playerId, gameType);
    }
    
    @GetMapping("/game-state/{playerId}")
    public Object getGameState(@PathVariable String playerId) {
        return gameManagerService.getGameState(playerId);
    }
    
    @PostMapping("/end-game/{playerId}")
    public void endGame(@PathVariable String playerId) {
        gameManagerService.endGame(playerId);
    }
    
    @GetMapping("/rules/{gameType}")
    public String getGameRules(@PathVariable String gameType) {
        return gameManagerService.getGameRules(gameType);
    }

    @GetMapping("/card")
    public Card getCard() {
        return deckService.dealCard();
    }
}