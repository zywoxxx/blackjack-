// src/games/blackjack/Card.js

export default class Card {
    constructor(suit, rank) {
        this.suit = suit;
        this.rank = rank;

        // Asegurar MAYÚSCULAS
        const fileSuit = suit.toUpperCase();  // S, H, C, D
        const fileRank = rank.toUpperCase();  // 2, 3, ..., 10, J, Q, K, A

        this.image = `${fileRank}${fileSuit}.png`;
    }

    getValue() {
        if (["J", "Q", "K"].includes(this.rank)) return 10;
        if (this.rank === "A") return 11;
        return parseInt(this.rank);
    }
}
