import React, { useState, useEffect } from 'react';
import { startGame, playGame, getGameState, endGame } from '../api/casinoApi';

const PokerGame = ({ playerId, onExit }) => {
    const [gameState, setGameState] = useState(null);
    const [gameResult, setGameResult] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        handleStartGame();
    }, []);

    const handleStartGame = async () => {
        setLoading(true);
        try {
            const result = await startGame(playerId, 'poker');
            setGameResult(result);
            const state = await getGameState(playerId);
            setGameState(state);
        } catch (error) {
            console.error('Error starting poker:', error);
        }
        setLoading(false);
    };

    const handleAction = async (action) => {
        setLoading(true);
        try {
            const gameRequest = {
                playerId: playerId,
                gameType: 'poker',
                betAmount: 20,
                gameSpecificData: action
            };
            const result = await playGame(gameRequest);
            setGameResult(result);
            
            const state = await getGameState(playerId);
            setGameState(state);
            
            if (result.status !== 'IN_PROGRESS') {
                setTimeout(() => handleStartGame(), 3000);
            }
        } catch (error) {
            console.error('Error playing poker:', error);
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

    return (
        <div style={{ 
            padding: '20px', 
            backgroundColor: '#2c5530', 
            minHeight: '100vh',
            color: 'white'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>🎰 Poker Texas Hold'em</h2>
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
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* Community Cards */}
                    <div style={{ textAlign: 'center' }}>
                        <h3>Cartas Comunitarias</h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', flexWrap: 'wrap' }}>
                            {gameState.communityCards?.map((card, index) => (
                                <div key={index}>
                                    {renderCard(card)}
                                </div>
                            ))}
                            {/* Show placeholders for missing community cards */}
                            {Array.from({ length: 5 - (gameState.communityCards?.length || 0) }).map((_, index) => (
                                <div key={`placeholder-${index}`} style={{
                                    width: '60px',
                                    height: '80px',
                                    border: '2px dashed #666',
                                    borderRadius: '5px',
                                    margin: '2px'
                                }} />
                            ))}
                        </div>
                        <p>Fase: {gameState.currentPhase || 'PREFLOP'}</p>
                    </div>

                    {/* Opponent Section */}
                    <div style={{ textAlign: 'center' }}>
                        <h3>Oponente</h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '5px' }}>
                            {/* Show back of cards for opponent */}
                            {Array.from({ length: 2 }).map((_, index) => (
                                <div key={index} style={{
                                    width: '60px',
                                    height: '80px',
                                    border: '1px solid #333',
                                    borderRadius: '5px',
                                    backgroundColor: '#1a1a1a',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '2px',
                                    color: 'white'
                                }}>
                                    🂠
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Player Section */}
                    <div style={{ textAlign: 'center' }}>
                        <h3>Tus Cartas</h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '5px' }}>
                            {gameState.playerCards?.map((card, index) => (
                                <div key={index}>
                                    {renderCard(card)}
                                </div>
                            ))}
                        </div>
                        <p>Tu Mano: {gameState.playerHandRank || 'Evaluando...'}</p>
                    </div>

                    {/* Game Actions */}
                    <div style={{ textAlign: 'center' }}>
                        {gameResult?.status === 'IN_PROGRESS' && (
                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button
                                    onClick={() => handleAction('call')}
                                    disabled={loading}
                                    style={{
                                        padding: '15px 30px',
                                        fontSize: '16px',
                                        backgroundColor: '#28a745',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Igualar
                                </button>
                                <button
                                    onClick={() => handleAction('raise')}
                                    disabled={loading}
                                    style={{
                                        padding: '15px 30px',
                                        fontSize: '16px',
                                        backgroundColor: '#ffc107',
                                        color: 'black',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Subir
                                </button>
                                <button
                                    onClick={() => handleAction('fold')}
                                    disabled={loading}
                                    style={{
                                        padding: '15px 30px',
                                        fontSize: '16px',
                                        backgroundColor: '#dc3545',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Retirarse
                                </button>
                            </div>
                        )}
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
                                <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
                                    Ganancias: ${gameResult.winnings}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            )}

            {loading && (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <p>Cargando...</p>
                </div>
            )}
        </div>
    );
};

export default PokerGame;
