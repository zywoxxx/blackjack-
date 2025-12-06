import React, { useEffect, useState } from 'react';
import { playGame, fetchPlayerStats } from '../api/casinoApi';

const CasinoTable = () => {
    const [playerStats, setPlayerStats] = useState([]);
    const [gameResult, setGameResult] = useState(null);

    useEffect(() => {
        const getPlayerStats = async () => {
            const stats = await fetchPlayerStats();
            setPlayerStats(stats);
        };
        getPlayerStats();
    }, []);

    const handlePlayGame = async () => {
        const result = await playGame();
        setGameResult(result);
    };

    return (
        <div className="casino-table">
            <h1>Casino Table</h1>
            <button onClick={handlePlayGame}>Play Game</button>
            {gameResult && <div className="game-result">Result: {gameResult}</div>}
            <h2>Player Statistics</h2>
            <ul>
                {playerStats.map((player, index) => (
                    <li key={index}>
                        {player.name}: {player.score}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CasinoTable;