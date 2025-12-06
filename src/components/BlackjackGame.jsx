import React, { useEffect, useState } from "react";
import Deck from "../games/blackjack/Deck";
import Player from "../games/blackjack/Player";

import "./Blackjack.css";

export default function BlackjackGame() {
  const [deck, setDeck] = useState(null);
  const [player, setPlayer] = useState(null);
  const [dealer, setDealer] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [bet, setBet] = useState(0);
  const [chips, setChips] = useState(500);
  const [message, setMessage] = useState("");
  const [showDealerCards, setShowDealerCards] = useState(false);

  // Crear deck + jugadores
  useEffect(() => {
    setDeck(new Deck());
    setPlayer(new Player("Jugador"));
    setDealer(new Player("Dealer"));
  }, []);

  // ⭐ Iniciar una nueva ronda
  const handleStartGame = () => {
    if (!deck || !player || !dealer) return;

    if (bet <= 0) {
      setMessage("Coloca una apuesta.");
      return;
    }
    if (bet > chips) {
      setMessage("No tienes suficientes fichas.");
      return;
    }

    // Reset
    const d = new Deck();
    setDeck(d);
    player.clearHand();
    dealer.clearHand();
    setShowDealerCards(false);
    setMessage("");

    // Repartir
    player.addCard(d.draw());
    player.addCard(d.draw());
    dealer.addCard(d.draw());
    dealer.addCard(d.draw());

    setPlayer({ ...player });
    setDealer({ ...dealer });

    setGameStarted(true);
  };

  // ⭐ Pedir carta
  const handleHit = () => {
    if (!deck || !player) return;

    player.addCard(deck.draw());
    setPlayer({ ...player });

    if (player.getScore() > 21) {
      setMessage("Te pasaste. Pierdes.");
      setChips(chips - bet);
      setShowDealerCards(true);
      setGameStarted(false);
    }
  };

  // ⭐ Plantarse
  const handleStand = () => {
    if (!deck || !dealer) return;

    setShowDealerCards(true);

    while (dealer.getScore() < 17) {
      dealer.addCard(deck.draw());
    }

    setDealer({ ...dealer });

    const p = player.getScore();
    const d = dealer.getScore();

    if (d > 21 || p > d) {
      setMessage("¡Ganaste!");
      setChips(chips + bet);
    } else if (p < d) {
      setMessage("Perdiste.");
      setChips(chips - bet);
    } else {
      setMessage("Empate.");
    }

    setGameStarted(false);
  };

  // ⭐ Render de cartas — ARREGLADO
  const renderCard = (card, index, hidden = false) => {
    return (
      <img
        key={index}
        className="card animate-card"
        src={
          hidden
            ? "/cards/back.png"
            : `/cards/${card.image}`   // <--- ESTA ES LA RUTA CORRECTA
        }
        alt="carta"
      />
    );
  };

  const handleExit = () => {
    window.location.href = "/";
  };

  return (
    <div className="blackjack-table">
      <h1 className="title">Blackjack</h1>

      <div className="chips-display">Fichas: {chips}</div>

      {/* Apuestas */}
      <div className="chips-container">
        <h3>Apuesta: {bet}</h3>

        <div className="chip-row">
          <img src="/chips/chip_10.png" className="chip" onClick={() => setBet(bet + 10)} />
          <img src="/chips/chip_25.png" className="chip" onClick={() => setBet(bet + 25)} />
          <img src="/chips/chip_50.png" className="chip" onClick={() => setBet(bet + 50)} />
          <img src="/chips/chip_100.png" className="chip" onClick={() => setBet(bet + 100)} />
        </div>

        <button className="btn-clear" onClick={() => setBet(0)}>
          Limpiar Apuesta
        </button>
      </div>

      {/* Dealer */}
      <div className="hand">
        <h2>Dealer</h2>
        <div className="cards">
          {dealer &&
            dealer.hand.map((card, i) =>
              renderCard(card, i, !showDealerCards && i === 1)
            )}
        </div>
      </div>

      {/* Jugador */}
      <div className="hand">
        <h2>Jugador</h2>
        <div className="cards">
          {player && player.hand.map((card, i) => renderCard(card, i))}
        </div>
        <h3>Puntaje: {player ? player.getScore() : 0}</h3>
      </div>

      {/* Botones */}
      <div className="controls">
        {!gameStarted && (
          <>
            <button className="btn-start" onClick={handleStartGame}>
              Nueva Ronda
            </button>

            <button className="btn-exit" onClick={handleExit}>
              Salir
            </button>
          </>
        )}

        {gameStarted && (
          <>
            <button className="btn-action" onClick={handleHit}>
              Pedir
            </button>

            <button className="btn-action" onClick={handleStand}>
              Plantarse
            </button>
          </>
        )}
      </div>

      <h2 className="message">{message}</h2>
    </div>
  );
}
