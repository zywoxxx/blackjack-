import React, { useState, useEffect } from 'react';
import { startGame, playGame, getGameState, endGame } from '../api/casinoApi';

const BaccaratGame = ({ playerId, onExit }) => {
    const [gameState, setGameState] = useState(null);
    const [gameResult, setGameResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedBet, setSelectedBet] = useState(null);

    useEffect(() => {
        handleStartGame();
    }, []);

    const handleStartGame = async () => {
        setLoading(true);
        try {
            const result = await startGame(playerId, 'baccarat');
            setGameResult(result);
            const state = await getGameState(playerId);
            setGameState(state);
            setSelectedBet(null);
        } catch (error) {
            console.error('Error starting baccarat:', error);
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
                gameType: 'baccarat',
                betAmount: 25,
                gameSpecificData: betType
            };
            const result = await playGame(gameRequest);
            setGameResult(result);
            
            const state = await getGameState(playerId);
            setGameState(state);
            
            if (result.status !== 'IN_PROGRESS') {
                setTimeout(() => handleStartGame(), 3000);
            }
        } catch (error) {
            console.error('Error playing baccarat:', error);
        }
        setLoading(false);
    };

    const handleExit = async () => {
        try {
            await endGame(playerId);
        } catch (error) {
            console.error('Error ending game:', error);
        }
        onExit();
    };

    const renderCard = (card) => {
        if (!card) return null;
        const suitSymbols = { 'HEARTS': '♥️', 'DIAMONDS': '♦️', 'CLUBS': '♣️', 'SPADES': '♠️' };
        return (
            <div style={{
                width: '60px',
                height: '80px',
                border: '1px solid #333',
                borderRadius: '5px',
                backgroundColor: '#fff',
                color: card.suit === 'HEARTS' || card.suit === 'DIAMONDS' ? 'red' : 'black',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '2px',
                fontSize: '12px'
            }}>
                <div>{card.rank}</div>
                <div>{suitSymbols[card.suit]}</div>
            </div>
        );
    };

    const getBaccaratScore = (cards) => {
        if (!cards) return 0;
        let total = 0;
        cards.forEach(card => {
            let value = 0;
            if (card.rank === 'A') value = 1;
            else if (['2','3','4','5','6','7','8','9'].includes(card.rank)) value = parseInt(card.rank);
            else value = 0; // 10, J, Q, K
            total += value;
        });
        return total % 10;
    };

    return (
        <div style={{ 
            padding: '20px', 
            backgroundColor: '#0a3d2e', 
            minHeight: '100vh',
            color: 'white'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>🎴 Baccarat</h2>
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

            {gameState && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    {/* Betting Area */}
                    <div style={{ textAlign: 'center' }}>
                        <h3>Haz tu apuesta</h3>
                        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => handleBet('player')}
                                disabled={loading}
                                style={{
                                    padding: '20px 40px',
                                    fontSize: '18px',
                                    backgroundColor: selectedBet === 'player' ? '#28a745' : '#007bff',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    opacity: loading ? 0.6 : 1
                                }}
                            >
                                JUGADOR<br/>
                                <small>Paga 1:1</small>
                            </button>
                            <button
                                onClick={() => handleBet('banker')}
                                disabled={loading}
                                style={{
                                    padding: '20px 40px',
                                    fontSize: '18px',
                                    backgroundColor: selectedBet === 'banker' ? '#28a745' : '#dc3545',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    opacity: loading ? 0.6 : 1
                                }}
                            >
                                BANCA<br/>
                                <small>Paga 1:1 (-5%)</small>
                            </button>
                            <button
                                onClick={() => handleBet('tie')}
                                disabled={loading}
                                style={{
                                    padding: '20px 40px',
                                    fontSize: '18px',
                                    backgroundColor: selectedBet === 'tie' ? '#28a745' : '#ffc107',
                                    color: selectedBet === 'tie' ? 'white' : 'black',
                                    border: 'none',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    opacity: loading ? 0.6 : 1
                                }}
                            >
                                EMPATE<br/>
                                <small>Paga 8:1</small>
                            </button>
                        </div>
                    </div>

                    {/* Game Table */}
                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start' }}>
                        {/* Player Section */}
                        <div style={{ textAlign: 'center', flex: 1 }}>
                            <h3>JUGADOR</h3>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', flexWrap: 'wrap', minHeight: '90px' }}>
                                {gameState.playerCards?.map((card, index) => (
                                    <div key={index}>
                                        {renderCard(card)}
                                    </div>
                                ))}
                            </div>
                            <div style={{ 
                                marginTop: '10px',
                                padding: '10px',
                                backgroundColor: 'rgba(0,123,255,0.2)',
                                borderRadius: '5px'
                            }}>
                                <strong>Puntuación: {gameState.playerScore}</strong>
                            </div>
                        </div>

                        {/* VS */}
                        <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            padding: '0 20px',
                            fontSize: '24px',
                            fontWeight: 'bold'
                        }}>
                            VS
                        </div>

                        {/* Banker Section */}
                        <div style={{ textAlign: 'center', flex: 1 }}>
                            <h3>BANCA</h3>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', flexWrap: 'wrap', minHeight: '90px' }}>
                                {gameState.bankerCards?.map((card, index) => (
                                    <div key={index}>
                                        {renderCard(card)}
                                    </div>
                                ))}
                            </div>
                            <div style={{ 
                                marginTop: '10px',
                                padding: '10px',
                                backgroundColor: 'rgba(220,53,69,0.2)',
                                borderRadius: '5px'
                            }}>
                                <strong>Puntuación: {gameState.bankerScore}</strong>
                            </div>
                        </div>
                    </div>

                    {/* Game Rules */}
                    <div style={{ 
                        textAlign: 'center',
                        padding: '15px',
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        borderRadius: '10px',
                        fontSize: '14px'
                    }}>
                        <h4>Reglas Rápidas</h4>
                        <p>A=1, 2-9=valor nominal, 10/J/Q/K=0 | Solo cuenta el último dígito | La mano más cercana a 9 gana</p>
                    </div>

                    {/* Game Result */}
                    {gameResult && (
                        <div style={{ 
                            textAlign: 'center',
                            padding: '20px',
                            backgroundColor: 'rgba(0,0,0,0.3)',
                            borderRadius: '10px'
                        }}>
                            <h3>Estado: {gameResult.status}</h3>
                            <p>{gameResult.message}</p>
                            {gameResult.winnings !== 0 && (
                                <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#28a745' }}>
                                    ¡Ganancias: ${gameResult.winnings}!
                                </p>
                            )}
                            {selectedBet && (
                                <p style={{ fontSize: '16px', opacity: 0.8 }}>
                                    Tu apuesta: {selectedBet.toUpperCase()}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            )}

            {loading && (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <p>🎲 Repartiendo cartas...</p>
                </div>
            )}
        </div>
    );
};

export default BaccaratGame;
