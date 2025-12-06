import React, { useEffect, useState } from 'react';
import { fetchPlayerStats } from '../api/casinoApi';

const PlayerStats = () => {
    const [playerStats, setPlayerStats] = useState([]);

    useEffect(() => {
        const getPlayerStats = async () => {
            const stats = await fetchPlayerStats();
            setPlayerStats(stats);
        };

        getPlayerStats();
    }, []);

    return (
        <div className="player-stats">
            <h2>Player Statistics</h2>
            <table>
                <thead>
                    <tr>
                        <th>Player Name</th>
                        <th>Games Played</th>
                        <th>Wins</th>
                        <th>Losses</th>
                        <th>Score</th>
                    </tr>
                </thead>
                <tbody>
                    {playerStats.map((player) => (
                        <tr key={player.id}>
                            <td>{player.name}</td>
                            <td>{player.gamesPlayed}</td>
                            <td>{player.wins}</td>
                            <td>{player.losses}</td>
                            <td>{player.score}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PlayerStats;