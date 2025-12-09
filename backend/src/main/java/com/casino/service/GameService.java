package com.casino.service;

import com.casino.model.Card;
import com.casino.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class GameService {

    @Autowired
    private PlayerRepository playerRepository;

    private List<Card> deck;
    private Random random;

    public GameService() {
        this.deck = new ArrayList<>();
        this.random = new Random();
        initializeDeck();
    }

    private void initializeDeck() {
        // Initialize the deck with cards
        String[] suits = {"Hearts", "Diamonds", "Clubs", "Spades"};
        String[] ranks = {"2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King", "Ace"};
        for (String suit : suits) {
            for (String rank : ranks) {
                deck.add(new Card(suit, rank));
            }
        }
    }

    public void startGame() {
        // Logic to start the game
        // Shuffle the deck or reset game state
    }

    public Card dealCard() {
        if (deck.isEmpty()) {
            initializeDeck(); // Reinitialize if deck is empty
        }
        int index = random.nextInt(deck.size());
        return deck.remove(index);
    }

    public int calculateScore(List<Card> cards) {
        int score = 0;
        for (Card card : cards) {
            String rank = card.getRank();
            if (rank.equals("Jack") || rank.equals("Queen") || rank.equals("King")) {
                score += 10;
            } else if (rank.equals("Ace")) {
                score += 11; // Ace can be 1 or 11, simplified here
            } else {
                score += Integer.parseInt(rank);
            }
        }
        return score;
    }
}