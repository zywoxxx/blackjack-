export default class Player {
    constructor(name, isDealer = false) {
        this.name = name;
        this.isDealer = isDealer;
        this.hand = [];
        this.chips = 300;
        this.currentBet = 0;
    }

    clearHand() {
        this.hand = [];
    }

    addCard(card) {
        if (!card) return;
        this.hand.push(card);
    }

    getScore() {
        let total = 0;
        let aces = 0;

        for (let c of this.hand) {
            total += c.numericValue;
            if (c.valor === "A") aces++;
        }

        while (total > 21 && aces > 0) {
            total -= 10;
            aces--;
        }

        return total;
    }

    placeBet(amount) {
        if (this.chips >= amount) {
            this.chips -= amount;
            this.currentBet += amount;
            return true;
        }
        return false;
    }
}
