package com.casino.service;

import com.casino.model.Card;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.*;

@Service
public class DeckService {
    
    private List<Card> deck;
    private Random random;
    
    @PostConstruct
    public void init() {
        this.random = new Random();
        initializeDeck();
    }
    
    /**
     * Inicializa una baraja completa de 52 cartas
     */
    public void initializeDeck() {
        this.deck = new ArrayList<>();
        String[] suits = {"Hearts", "Diamonds", "Clubs", "Spades"};
        String[] ranks = {"2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King", "Ace"};
        
        for (String suit : suits) {
            for (String rank : ranks) {
                deck.add(new Card(suit, rank));
            }
        }
        shuffleDeck();
    }
    
    /**
     * Baraja las cartas aleatoriamente
     */
    public void shuffleDeck() {
        Collections.shuffle(deck, random);
    }
    
    /**
     * Reparte una carta de la baraja
     * @return La carta repartida
     */
    public Card dealCard() {
        if (deck.isEmpty()) {
            initializeDeck(); // Reinicializa si la baraja está vacía
        }
        return deck.remove(deck.size() - 1);
    }
    
    /**
     * Obtiene el número de cartas restantes en la baraja
     * @return Número de cartas restantes
     */
    public int getRemainingCards() {
        return deck.size();
    }
    
    /**
     * Reinicia la baraja completa
     */
    public void resetDeck() {
        initializeDeck();
    }
}
