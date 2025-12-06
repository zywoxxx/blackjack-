// src/games/blackjack/BlackjackGame.js

import Deck from "./Deck";
import Player from "./Player";

export default class BlackjackGame {
    constructor() {
        this.deck = new Deck();
        this.player = new Player("Jugador");
        this.dealer = new Player("Dealer", true);

        this.roundActive = false;
    }

    // -----------------------------
    // NUEVA RONDA
    // -----------------------------
    newRound() {
        if (this.player.currentBet <= 0) {
            return { ok: false, message: "Debes apostar antes de jugar" };
        }

        this.roundActive = true;

        // limpiar manos
        this.player.clearHand();
        this.dealer.clearHand();

        // nuevo mazo
        this.deck = new Deck();

        // repartir
        const c1 = this.deck.draw();
        const c2 = this.deck.draw();
        const c3 = this.deck.draw();
        const c4 = this.deck.draw();

        this.player.addCard(c1);
        this.dealer.addCard(c2);
        this.player.addCard(c3);
        this.dealer.addCard(c4);

        console.log("Jugador recibe:", this.player.hand);
        console.log("Dealer recibe:", this.dealer.hand);

        // blackjack natural
        if (this.player.getScore() === 21) {
            return { ok: true, autoEnd: true, result: "player_blackjack" };
        }

        return { ok: true, autoEnd: false };
    }

    // -----------------------------
    // PEDIR
    // -----------------------------
    hitPlayer() {
        if (!this.roundActive) return;

        const card = this.deck.draw();
        this.player.addCard(card);

        console.log("Jugador pide:", this.player.hand);

        if (this.player.getScore() > 21) {
            this.roundActive = false;
            return "player_bust";
        }
        return "continue";
    }

    // -----------------------------
    // JUEGO DEL DEALER
    // -----------------------------
    hitDealer() {
        while (this.dealer.getScore() < 17) {
            const c = this.deck.draw();
            this.dealer.addCard(c);
        }
        console.log("Dealer termina:", this.dealer.hand);
    }

    // -----------------------------
    // EVALUAR RESULTADO
    // -----------------------------
    evaluate() {
        this.roundActive = false;

        const p = this.player.getScore();
        const d = this.dealer.getScore();

        // dealer se pasa
        if (d > 21) {
            return "dealer_bust";
        }

        // jugador se pasa
        if (p > 21) {
            return "player_bust";
        }

        if (p === d) return "push";
        if (p > d) return "player_win";
        return "dealer_win";
    }
}
