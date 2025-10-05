import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function LeaderBoard() {
  const [scores, setScores] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tictac_leaderboard")) || [];
    setScores(stored);
  }, []);

  const resetScores = () => {
    localStorage.removeItem("tictac_leaderboard");
    setScores([]);
  };

  return (
    <div className="dark-bg">
      <div className="header">
        <h2 className="title">Leaderboard</h2>
        <button className="leader-btn" onClick={() => navigate("/")}>Back</button>
      </div>

      <div className="leaderboard">
        {scores.length === 0 ? (
          <p>No scores yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Player</th>
                <th>Side</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((s, i) => (
                <tr key={i}>
                  <td>{s.name}</td>
                  <td>{s.side}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <button className="reset" onClick={resetScores}>Reset Leaderboard</button>
      </div>
    </div>
  );
}
