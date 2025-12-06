import React, { useState } from 'react';
import BlackjackGame from './components/BlackjackGame';
import PokerGame from './components/PokerGame';
import BaccaratGame from './components/BaccaratGame';
import RouletteGame from './components/RouletteGame';
import SolitaireGame from './components/SolitaireGame';

const juegos = [
  { name: 'Blackjack', component: 'blackjack', icon: '🃏', description: 'Llega a 21 sin pasarte' },
  { name: 'Poker', component: 'poker', icon: '🎰', description: 'Texas Hold\'em' },
  { name: 'Baccarat', component: 'baccarat', icon: '🎴', description: 'Jugador, Banca o Empate' },
  { name: 'Ruleta', component: 'roulette', icon: '🎡', description: 'Apuesta y gira la rueda' },
  { name: 'Solitario', component: 'solitaire', icon: '♠️', description: 'Klondike clásico' }
];

function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [currentGame, setCurrentGame] = useState(null);
  const [playerId] = useState('player1'); // Por simplicidad, usar ID fijo

  const startGame = (gameComponent) => {
    setCurrentGame(gameComponent);
  };

  const exitGame = () => {
    setCurrentGame(null);
  };

  const renderGame = () => {
    switch (currentGame) {
      case 'blackjack':
        return <BlackjackGame playerId={playerId} onExit={exitGame} />;
      case 'poker':
        return <PokerGame playerId={playerId} onExit={exitGame} />;
      case 'baccarat':
        return <BaccaratGame playerId={playerId} onExit={exitGame} />;
      case 'roulette':
        return <RouletteGame playerId={playerId} onExit={exitGame} />;
      case 'solitaire':
        return <SolitaireGame playerId={playerId} onExit={exitGame} />;
      default:
        return null;
    }
  };

  if (currentGame) {
    return renderGame();
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', background: 'linear-gradient(135deg, #1b1b1b, #2d4a3e)', color: '#fff' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(10px)' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', letterSpacing: '3px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>🎰 CASINO ROA</h1>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(255,179,0,0.2)', borderRadius: '20px', border: '1px solid #ffb300' }}>
            <span>💰 Jugador: {playerId}</span>
          </div>
          <button style={{ padding: '0.5rem 1.5rem', fontSize: '1rem', borderRadius: '5px', border: 'none', background: '#ffb300', color: '#222', cursor: 'pointer', fontWeight: 'bold' }}>
            Profile
          </button>
        </div>
      </header>
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '2rem' }}>
        {!menuVisible ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                🎲 Bienvenido al Casino
              </h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: '600px', margin: '0 auto' }}>
                Disfruta de los mejores juegos de casino. Juega responsablemente y diviértete.
              </p>
            </div>
            <button
              onClick={() => setMenuVisible(true)}
              style={{
                padding: '2rem 4rem',
                fontSize: '2rem',
                borderRadius: '15px',
                border: 'none',
                background: 'linear-gradient(45deg, #ffb300, #ff8f00)',
                color: '#222',
                cursor: 'pointer',
                fontWeight: 'bold',
                boxShadow: '0 8px 25px rgba(255,179,0,0.3)',
                transition: 'transform 0.2s',
                textTransform: 'uppercase',
                letterSpacing: '2px'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              🎯 Iniciar Juegos
            </button>
          </div>
        ) : (
          <div style={{ marginTop: '2rem', textAlign: 'center', width: '100%', maxWidth: '1200px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>🎮 Selecciona tu Juego</h2>
              <button
                onClick={() => setMenuVisible(false)}
                style={{
                  padding: '10px 20px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                ← Volver
              </button>
            </div>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
              padding: '1rem'
            }}>
              {juegos.map(juego => (
                <div
                  key={juego.component}
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '15px',
                    padding: '2rem',
                    textAlign: 'center',
                    backdropFilter: 'blur(10px)',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(255,179,0,0.2)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  onClick={() => startGame(juego.component)}
                >
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                    {juego.icon}
                  </div>
                  <h3 style={{ 
                    fontSize: '1.8rem', 
                    marginBottom: '1rem',
                    background: 'linear-gradient(45deg, #ffb300, #ff8f00)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: 'bold'
                  }}>
                    {juego.name}
                  </h3>
                  <p style={{ 
                    fontSize: '1rem', 
                    opacity: 0.8,
                    marginBottom: '1.5rem'
                  }}>
                    {juego.description}
                  </p>
                  <button
                    style={{
                      padding: '12px 30px',
                      fontSize: '1.1rem',
                      borderRadius: '25px',
                      border: 'none',
                      background: 'linear-gradient(45deg, #28a745, #20c997)',
                      color: 'white',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.background = 'linear-gradient(45deg, #218838, #1ea085)'}
                    onMouseOut={(e) => e.target.style.background = 'linear-gradient(45deg, #28a745, #20c997)'}
                  >
                    🎲 Jugar Ahora
                  </button>
                </div>
              ))}
            </div>
            
            <div style={{ 
              marginTop: '3rem',
              padding: '2rem',
              background: 'rgba(255,179,0,0.1)',
              borderRadius: '10px',
              border: '1px solid rgba(255,179,0,0.3)'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>🎯 Consejos de Juego</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.9rem' }}>
                <div>• Establece límites antes de jugar</div>
                <div>• Juega solo lo que puedas permitirte perder</div>
                <div>• Tómate descansos regulares</div>
                <div>• El juego debe ser divertido</div>
              </div>
            </div>
          </div>
        )}
      </main>
      <footer style={{ 
        textAlign: 'center', 
        padding: '2rem',
        background: 'rgba(0,0,0,0.3)',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <p style={{ margin: 0, opacity: 0.7 }}>
          🎰 Casino ROA - Juega Responsablemente | © 2024
        </p>
      </footer>
    </div>
  );
}
                      border: 'none',
                      background: '#fff',
                      color: '#1b1b1b',
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                  >
                    {juego}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;