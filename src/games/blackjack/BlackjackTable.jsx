// src/games/blackjack/BlackjackTable.jsx
import React, { useState } from "react";
import BlackjackGame from "./BlackjackGame";
import "./Blackjack.css";

import chip10 from "./images/chip_10.png";
import chip50 from "./images/chip_50.png";
import chip100 from "./images/chip_100.png";
import chip1000 from "./images/chip_1000.png";

import confetti from "canvas-confetti";

const BlackjackTable = ({ onExit }) => {
  const [game] = useState(new BlackjackGame());
  const [_, forceRender] = useState(0);
  const forceUpdate = () => forceRender((x) => x + 1);

  const [revealDealer, setRevealDealer] = useState(false);
  const [modalResult, setModalResult] = useState(null);
  const [roundActive, setRoundActive] = useState(false);
  const [dealing, setDealing] = useState(false);

  /* Modal */
  const ResultModal = ({ result, onClose }) => {
    const titles = { win: "¡GANASTE!", lose: "PERDISTE", push: "EMPATE" };
    const messages = {
      win: "¡La suerte está de tu lado! 💰✨",
      lose: "La casa gana esta vez… 🥲",
      push: "Empate técnico. Intenta otra ronda.",
    };

    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className={`modal neon-${result}`} onClick={(e) => e.stopPropagation()}>
          <h2 className="modal-title">{titles[result]}</h2>
          <p className="modal-message">{messages[result]}</p>
          <img src="/casino_icon.png" className="modal-icon" alt="icon" />
          <button className="modal-btn" onClick={onClose}>Continuar</button>
        </div>
      </div>
    );
  };

  // ---------------------------
  // INICIAR RONDA
  // ---------------------------
  const startRound = () => {
    if (game.player.currentBet <= 0) {
      alert("Coloca una apuesta antes de iniciar la ronda.");
      return;
    }

    game.newRound();

    setRevealDealer(false);
    setModalResult(null);
    setRoundActive(true);
    setDealing(true);

    forceUpdate();

    setTimeout(() => {
      setDealing(false);
      forceUpdate();
    }, 350);
  };

  // ---------------------------
  // PEDIR CARTA
  // ---------------------------
  const hit = () => {
    if (!roundActive) return;

    game.hitPlayer();
    forceUpdate();

    if (game.player.getScore() > 21) {
      setRevealDealer(true);
      setTimeout(() => finishRound(), 500);
    }
  };

  // ---------------------------
  // PLANTARSE
  // ---------------------------
  const stand = () => {
    if (!roundActive) return;

    setRevealDealer(true);

    setTimeout(() => {
      game.hitDealer();
      forceUpdate();
      setTimeout(() => finishRound(), 400);
    }, 300);
  };

  // ---------------------------
  // APUESTAS
  // ---------------------------
  const bet = (amount) => {
    if (roundActive) return;

    if (game.player.placeBet(amount)) {
      forceUpdate();
    } else {
      alert("No tienes suficientes fichas.");
    }
  };

  // ---------------------------
  // FINALIZAR RONDA
  // ---------------------------
  const finishRound = () => {
    const result = game.evaluate();
    let finalResult = "";

    if (result === "player_win" || result === "dealer_bust") {
      game.player.chips += game.player.currentBet * 2;
      finalResult = "win";

      confetti({
        particleCount: 180,
        spread: 70,
        origin: { y: 0.6 },
      });
    } else if (result === "dealer_win" || result === "player_bust") {
      finalResult = "lose";
    } else {
      game.player.chips += game.player.currentBet;
      finalResult = "push";
    }

    game.player.currentBet = 0;

    setModalResult(finalResult);
    setRoundActive(false);
    forceUpdate();
  };

  return (
    <div className="blackjack-table">
      <h1 className="title">Blackjack</h1>

      <button className="exit-btn" onClick={onExit}>⟵ Salir</button>

      {/* APUESTA */}
      <div className="bet-circle">
        <span className="bet-text">Apuesta: ${game.player.currentBet}</span>
      </div>

      <div className={`chips-bar ${dealing ? "dealing" : ""}`}>
        <img src={chip10} className="chip" onClick={() => bet(10)} />
        <img src={chip50} className="chip" onClick={() => bet(50)} />
        <img src={chip100} className="chip" onClick={() => bet(100)} />
        <img src={chip1000} className="chip" onClick={() => bet(1000)} />
      </div>

      {/* DEALER */}
      <h2 className="dealer-label">Dealer</h2>
      <div className={`cards-row ${dealing ? "dealing-row" : ""}`}>
        {game.dealer.hand.map((card, i) => (
          <div key={i} className={`card ${dealing ? "deal-anim" : ""}`}>
            <img
              src={
                i === 1 && !revealDealer
                  ? "/cards/back.png"
                  : `/cards/${card.image}`
              }
              alt={card.image}
              className="card-img"
            />
          </div>
        ))}
      </div>

      {/* PLAYER */}
      <h2 className="player-label">Jugador ({game.player.getScore()})</h2>
      <div className={`cards-row ${dealing ? "dealing-row" : ""}`}>
        {game.player.hand.map((card, i) => (
          <div key={i} className={`card ${dealing ? "deal-anim" : ""}`}>
            <img
              src={`/cards/${card.image}`}
              alt={card.image}
              className="card-img"
            />
          </div>
        ))}
      </div>

      {/* BOTONES */}
      <div className="controls">
        <button className="btn" onClick={startRound} disabled={roundActive}>
          Nueva Ronda
        </button>
        <button className="btn" onClick={hit} disabled={!roundActive}>
          Pedir
        </button>
        <button className="btn" onClick={stand} disabled={!roundActive}>
          Plantarse
        </button>
      </div>

      {/* FICHAS */}
      <div className="player-info">
        <p>Fichas: {game.player.chips}</p>
      </div>

      {/* MODAL */}
      {modalResult && (
        <ResultModal
          result={modalResult}
          onClose={() => {
            setModalResult(null);
            game.player.clearHand();
            game.dealer.clearHand();
            setRevealDealer(false);
            forceUpdate();
          }}
        />
      )}
    </div>
  );
};

export default BlackjackTable;
