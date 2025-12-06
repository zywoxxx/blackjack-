import React, { useState, useEffect } from 'react';
import { startGame, playGame, getGameState, endGame } from '../api/casinoApi';

const RouletteGame = ({ playerId, onExit }) => {
    const [gameState, setGameState] = useState(null);
    const [gameResult, setGameResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedBet, setSelectedBet] = useState(null);
    const [betAmount, setBetAmount] = useState(10);

    const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    const blackNumbers = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];

    useEffect(() => {
        handleStartGame();
    }, []);

    const handleStartGame = async () => {
        setLoading(true);
        try {
            const result = await startGame(playerId, 'roulette');
            setGameResult(result);
            const state = await getGameState(playerId);
            setGameState(state);
            setSelectedBet(null);
        } catch (error) {
            console.error('Error starting roulette:', error);
        }
        setLoading(false);
    };

    const handleBet = async (betType) => {
        if (loading) return;
        setSelectedBet(betType);
        setLoading(true);
        
        try {
            const gameRequest = {
                playerId: playerId,
                gameType: 'roulette',
                betAmount: betAmount,
                gameSpecificData: betType
            };
            const result = await playGame(gameRequest);
            setGameResult(result);
            
            const state = await getGameState(playerId);
            setGameState(state);
            
            setTimeout(() => {
                setSelectedBet(null);
                setLoading(false);
            }, 3000);
        } catch (error) {
            console.error('Error playing roulette:', error);
            setLoading(false);
        }
    };

    const handleExit = async () => {
        try {
            await endGame(playerId);
        } catch (error) {
            console.error('Error ending game:', error);
        }
        onExit();
    };

    const getNumberColor = (number) => {
        if (number === 0) return 'green';
        if (redNumbers.includes(number)) return 'red';
        return 'black';
    };

    const renderRouletteWheel = () => {
        if (!gameState) return null;
        
        return (
            <div style={{ 
                textAlign: 'center',
                marginBottom: '20px'
            }}>
                <div style={{
                    width: '200px',
                    height: '200px',
                    borderRadius: '50%',
                    border: '8px solid #ffd700',
                    margin: '0 auto',
                    position: 'relative',
                    backgroundColor: '#2d5016',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    animation: loading ? 'spin 2s linear' : 'none'
                }}>
                    <div style={{
                        fontSize: '24px',
                        fontWeight: 'bold',
                        color: gameState.lastColor === 'ROJO' ? 'red' : gameState.lastColor === 'NEGRO' ? 'black' : 'green'
                    }}>
                        {gameState.lastNumber}
                    </div>
                </div>
                
                {gameState.recentNumbers && gameState.recentNumbers.length > 0 && (
                    <div style={{ marginTop: '15px' }}>
                        <h4>Números Recientes:</h4>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', flexWrap: 'wrap' }}>
                            {gameState.recentNumbers.map((numberInfo, index) => (
                                <span key={index} style={{
                                    padding: '5px 10px',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    borderRadius: '15px',
                                    fontSize: '12px'
                                }}>
                                    {numberInfo}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const renderBettingTable = () => {
        const numbers = Array.from({length: 37}, (_, i) => i);
        
        return (
            <div style={{ marginBottom: '20px' }}>
                <h3>Mesa de Apuestas</h3>
                
                {/* Bet Amount Selector */}
                <div style={{ marginBottom: '15px', textAlign: 'center' }}>
                    <label>Cantidad de Apuesta: </label>
                    <select 
                        value={betAmount} 
                        onChange={(e) => setBetAmount(parseInt(e.target.value))}
                        style={{
                            padding: '5px',
                            marginLeft: '10px',
                            backgroundColor: '#333',
                            color: 'white',
                            border: '1px solid #666'
                        }}
                    >
                        <option value={5}>$5</option>
                        <option value={10}>$10</option>
                        <option value={25}>$25</option>
                        <option value={50}>$50</option>
                        <option value={100}>$100</option>
                    </select>
                </div>

                {/* Number Grid */}
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(13, 1fr)', 
                    gap: '2px',
                    marginBottom: '15px',
                    maxWidth: '600px',
                    margin: '0 auto 15px auto'
                }}>
                    {/* Green 0 */}
                    <button
                        onClick={() => handleBet('0')}
                        disabled={loading}
                        style={{
                            gridColumn: '1 / -1',
                            padding: '10px',
                            backgroundColor: selectedBet === '0' ? '#90EE90' : 'green',
                            color: 'white',
                            border: '1px solid #333',
                            cursor: 'pointer'
                        }}
                    >
                        0
                    </button>
                    
                    {/* Numbers 1-36 */}
                    {numbers.slice(1).map(number => (
                        <button
                            key={number}
                            onClick={() => handleBet(number.toString())}
                            disabled={loading}
                            style={{
                                padding: '8px',
                                backgroundColor: selectedBet === number.toString() ? 
                                    '#90EE90' : getNumberColor(number),
                                color: 'white',
                                border: '1px solid #333',
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                        >
                            {number}
                        </button>
                    ))}
                </div>

                {/* Outside Bets */}
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                    gap: '10px',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <button
                        onClick={() => handleBet('red')}
                        disabled={loading}
                        style={{
                            padding: '15px',
                            backgroundColor: selectedBet === 'red' ? '#90EE90' : 'darkred',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        ROJO<br/><small>1:1</small>
                    </button>
                    
                    <button
                        onClick={() => handleBet('black')}
                        disabled={loading}
                        style={{
                            padding: '15px',
                            backgroundColor: selectedBet === 'black' ? '#90EE90' : '#333',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        NEGRO<br/><small>1:1</small>
                    </button>
                    
                    <button
                        onClick={() => handleBet('even')}
                        disabled={loading}
                        style={{
                            padding: '15px',
                            backgroundColor: selectedBet === 'even' ? '#90EE90' : '#666',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        PAR<br/><small>1:1</small>
                    </button>
                    
                    <button
                        onClick={() => handleBet('odd')}
                        disabled={loading}
                        style={{
                            padding: '15px',
                            backgroundColor: selectedBet === 'odd' ? '#90EE90' : '#666',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        IMPAR<br/><small>1:1</small>
                    </button>
                    
                    <button
                        onClick={() => handleBet('low')}
                        disabled={loading}
                        style={{
                            padding: '15px',
                            backgroundColor: selectedBet === 'low' ? '#90EE90' : '#666',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        1-18<br/><small>1:1</small>
                    </button>
                    
                    <button
                        onClick={() => handleBet('high')}
                        disabled={loading}
                        style={{
                            padding: '15px',
                            backgroundColor: selectedBet === 'high' ? '#90EE90' : '#666',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        19-36<br/><small>1:1</small>
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div style={{ 
            padding: '20px', 
            backgroundColor: '#1a472a', 
            minHeight: '100vh',
            color: 'white'
        }}>
            <style>
                {`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                `}
            </style>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>🎡 Ruleta Europea</h2>
                <button onClick={handleExit} style={{
                    padding: '10px 20px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}>
                    Salir
                </button>
            </div>

            {renderRouletteWheel()}
            {renderBettingTable()}

            {/* Game Result */}
            {gameResult && (
                <div style={{ 
                    textAlign: 'center',
                    padding: '20px',
                    backgroundColor: 'rgba(0,0,0,0.3)',
                    borderRadius: '10px',
                    marginTop: '20px'
                }}>
                    <h3>Resultado</h3>
                    <p>{gameResult.message}</p>
                    {gameResult.winnings !== 0 && (
                        <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#28a745' }}>
                            ¡Ganancias: ${gameResult.winnings}!
                        </p>
                    )}
                    {selectedBet && (
                        <p style={{ fontSize: '16px', opacity: 0.8 }}>
                            Tu apuesta: {selectedBet.toUpperCase()} (${betAmount})
                        </p>
                    )}
                </div>
            )}

            {loading && (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <p>🎲 Girando la ruleta...</p>
                </div>
            )}
        </div>
    );
};

export default RouletteGame;
