import React, { useState, useEffect } from 'react';
import { startGame, playGame, getGameState, endGame } from '../api/casinoApi';

const SolitaireGame = ({ playerId, onExit }) => {
    const [gameState, setGameState] = useState(null);
    const [gameResult, setGameResult] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        handleStartGame();
    }, []);

    const handleStartGame = async () => {
        setLoading(true);
        try {
            const result = await startGame(playerId, 'solitaire');
            setGameResult(result);
            const state = await getGameState(playerId);
            setGameState(state);
        } catch (error) {
            console.error('Error starting solitaire:', error);
        }
        setLoading(false);
    };

    const handleAction = async (action) => {
        setLoading(true);
        try {
            const gameRequest = {
                playerId: playerId,
                gameType: 'solitaire',
                betAmount: 0,
                gameSpecificData: action
            };
            const result = await playGame(gameRequest);
            setGameResult(result);
            
            const state = await getGameState(playerId);
            setGameState(state);
            
            if (result.status === 'WON') {
                setTimeout(() => handleStartGame(), 3000);
            }
        } catch (error) {
            console.error('Error playing solitaire:', error);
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

    const renderCard = (card, isBack = false) => {
        if (!card) return null;
        
        if (isBack || !card.faceUp) {
            return (
                <div style={{
                    width: '50px',
                    height: '70px',
                    border: '1px solid #333',
                    borderRadius: '5px',
                    backgroundColor: '#1a1a1a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '1px',
                    color: 'white',
                    fontSize: '20px'
                }}>
                    🂠
                </div>
            );
        }
        
        const suitSymbols = { 'HEARTS': '♥️', 'DIAMONDS': '♦️', 'CLUBS': '♣️', 'SPADES': '♠️' };
        const isRed = card.suit === 'HEARTS' || card.suit === 'DIAMONDS';
        
        return (
            <div style={{
                width: '50px',
                height: '70px',
                border: '1px solid #333',
                borderRadius: '5px',
                backgroundColor: '#fff',
                color: isRed ? 'red' : 'black',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '1px',
                fontSize: '10px',
                cursor: 'pointer'
            }}>
                <div>{card.rank}</div>
                <div>{suitSymbols[card.suit]}</div>
            </div>
        );
    };

    const renderFoundations = () => {
        if (!gameState?.foundations) return null;
        
        const suits = ['HEARTS', 'DIAMONDS', 'CLUBS', 'SPADES'];
        const suitSymbols = { 'HEARTS': '♥️', 'DIAMONDS': '♦️', 'CLUBS': '♣️', 'SPADES': '♠️' };
        
        return (
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
                {suits.map(suit => {
                    const foundation = gameState.foundations[suit];
                    const topCard = foundation && foundation.length > 0 ? foundation[foundation.length - 1] : null;
                    
                    return (
                        <div key={suit} style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '12px', marginBottom: '5px' }}>
                                {suitSymbols[suit]} ({foundation?.length || 0}/13)
                            </div>
                            <div style={{
                                width: '50px',
                                height: '70px',
                                border: '2px dashed #666',
                                borderRadius: '5px',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative'
                            }}>
                                {topCard ? renderCard(topCard) : (
                                    <span style={{ fontSize: '24px' }}>{suitSymbols[suit]}</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderTableau = () => {
        if (!gameState?.tableau) return null;
        
        return (
            <div style={{ marginBottom: '20px' }}>
                <h4 style={{ textAlign: 'center', marginBottom: '15px' }}>Tableau</h4>
                <div style={{ 
                    display: 'flex', 
                    gap: '10px', 
                    justifyContent: 'center',
                    overflowX: 'auto',
                    padding: '10px'
                }}>
                    {gameState.tableau.map((column, colIndex) => (
                        <div key={colIndex} style={{
                            minWidth: '60px',
                            minHeight: '80px',
                            border: column.length === 0 ? '2px dashed #666' : 'none',
                            borderRadius: '5px',
                            position: 'relative'
                        }}>
                            {column.length === 0 ? (
                                <div style={{
                                    width: '50px',
                                    height: '70px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '12px',
                                    color: '#666'
                                }}>
                                    K
                                </div>
                            ) : (
                                column.map((card, cardIndex) => (
                                    <div 
                                        key={cardIndex}
                                        style={{
                                            position: cardIndex === 0 ? 'static' : 'absolute',
                                            top: cardIndex === 0 ? 0 : `${cardIndex * 15}px`,
                                            zIndex: cardIndex
                                        }}
                                    >
                                        {renderCard(card)}
                                    </div>
                                ))
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderControls = () => {
        return (
            <div style={{ 
                display: 'flex', 
                gap: '10px', 
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginTop: '20px'
            }}>
                <button
                    onClick={() => handleAction('draw')}
                    disabled={loading}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Sacar Carta
                </button>
                
                <button
                    onClick={() => handleAction('auto')}
                    disabled={loading}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Auto Mover
                </button>
                
                <button
                    onClick={handleStartGame}
                    disabled={loading}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#ffc107',
                        color: 'black',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Nuevo Juego
                </button>
            </div>
        );
    };

    return (
        <div style={{ 
            padding: '20px', 
            backgroundColor: '#0f3460', 
            minHeight: '100vh',
            color: 'white'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>♠️ Solitario Klondike</h2>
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
                <div>
                    {/* Game Stats */}
                    <div style={{ 
                        textAlign: 'center', 
                        marginBottom: '20px',
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '30px',
                        flexWrap: 'wrap'
                    }}>
                        <div style={{ padding: '10px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px' }}>
                            <strong>Movimientos: {gameState.moves || 0}</strong>
                        </div>
                        <div style={{ padding: '10px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px' }}>
                            <strong>Tiempo: {gameState.gameTime || 0}s</strong>
                        </div>
                        <div style={{ padding: '10px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px' }}>
                            <strong>Mazo: {gameState.stock || 0} cartas</strong>
                        </div>
                    </div>

                    {/* Stock and Waste */}
                    <div style={{ 
                        display: 'flex', 
                        gap: '20px', 
                        justifyContent: 'center',
                        marginBottom: '20px'
                    }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '12px', marginBottom: '5px' }}>Mazo</div>
                            <div style={{
                                width: '50px',
                                height: '70px',
                                border: '1px solid #333',
                                borderRadius: '5px',
                                backgroundColor: gameState.stock > 0 ? '#1a1a1a' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                border: gameState.stock === 0 ? '2px dashed #666' : '1px solid #333'
                            }}
                            onClick={() => handleAction('draw')}
                            >
                                {gameState.stock > 0 ? '🂠' : ''}
                            </div>
                        </div>
                        
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '12px', marginBottom: '5px' }}>Descarte</div>
                            <div style={{
                                width: '50px',
                                height: '70px',
                                border: '2px dashed #666',
                                borderRadius: '5px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {gameState.waste ? renderCard(gameState.waste) : ''}
                            </div>
                        </div>
                    </div>

                    {/* Foundations */}
                    <div>
                        <h4 style={{ textAlign: 'center', marginBottom: '15px' }}>Fundaciones</h4>
                        {renderFoundations()}
                    </div>

                    {/* Tableau */}
                    {renderTableau()}

                    {/* Controls */}
                    {renderControls()}

                    {/* Game Rules */}
                    <div style={{ 
                        textAlign: 'center',
                        padding: '15px',
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        borderRadius: '10px',
                        fontSize: '12px',
                        marginTop: '20px'
                    }}>
                        <h4>Instrucciones</h4>
                        <p>Mueve todas las cartas a las fundaciones (A-K por palo). En el tableau: orden descendente alternando colores.</p>
                    </div>

                    {/* Game Result */}
                    {gameResult && (
                        <div style={{ 
                            textAlign: 'center',
                            padding: '20px',
                            backgroundColor: 'rgba(0,0,0,0.3)',
                            borderRadius: '10px',
                            marginTop: '20px'
                        }}>
                            <h3>Estado: {gameResult.status}</h3>
                            <p>{gameResult.message}</p>
                            {gameResult.winnings !== 0 && (
                                <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#28a745' }}>
                                    ¡Puntuación: {gameResult.winnings}!
                                </p>
                            )}
                        </div>
                    )}
                </div>
            )}

            {loading && (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <p>🎴 Procesando...</p>
                </div>
            )}
        </div>
    );
};

export default SolitaireGame;
