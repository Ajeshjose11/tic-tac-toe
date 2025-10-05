import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function TicTacToe() {
  const navigate = useNavigate();
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [modalOpen, setModalOpen] = useState(true);
  const [endModal, setEndModal] = useState(false);
  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");
  const [currentPlayer, setCurrentPlayer] = useState("X");


  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const copy = [...board];
    copy[i] = xIsNext ? "X" : "O";
    const win = checkWinner(copy);
    setBoard(copy);
    setXIsNext(!xIsNext);
    setWinner(win);
    setCurrentPlayer(xIsNext ? "O" : "X");
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
    setEndModal(false);
  };
 
  
  useEffect(() => {
    if (winner) {
      const winnerName = winner === "X" ? playerX : playerO;
      const stored = JSON.parse(localStorage.getItem("tictac_leaderboard")) || [];
      const updated = [...stored, { name: winnerName, side: winner, date: new Date().toLocaleString() }];
      localStorage.setItem("tictac_leaderboard", JSON.stringify(updated));
      setEndModal(true);
    } else if (!winner && board.every(Boolean)) {
      setEndModal(true);
    }
  }, [winner, board]);

  const startGame = (e) => {
    e.preventDefault();
    if (!playerX || !playerO) return;
    setModalOpen(false);
  };

  const status = winner
    ? `Winner: ${winner === "X" ? playerX : playerO}`
    : board.every(Boolean)
      ? "It's a draw!"
      : `Turn: ${currentPlayer === "X" ? playerX + " (X)" : playerO + " (O)"}`;

  return (
    <div className="dark-bg">
      <div className="header">
        <h2 className="title">Tic-Tac-Toe</h2>
        <button className="leader-btn" onClick={() => navigate("/leaderboard")}>
          Leaderboard
        </button>
      </div>

    
      <div className="game ticgame">
        <p className="status">{status}</p>
        <div className="board">
          {board.map((val, i) => (
            <button key={i} className="square" onClick={() => handleClick(i)}>
              {val === "X" ? "❌" : val === "O" ? "⭕" : ""}
            </button>
          ))}
        </div>
        <button className="reset" onClick={resetGame}>Restart</button>
      </div>

      {modalOpen && (
        <div className="modal">
          <div className="modal-box">
            <h3>Enter Player Names</h3>
            <form onSubmit={startGame}>
              <input
                type="text"
                placeholder="Player X name"
                value={playerX}
                onChange={(e) => setPlayerX(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Player O name"
                value={playerO}
                onChange={(e) => setPlayerO(e.target.value)}
                required
              />
              <button type="submit" className="start-btn">Start Game</button>
            </form>
          </div>
        </div>
      )}

      {endModal && (
        <div className="modal">
          <div className="modal-box">
            <h3>
              {winner
                ? `${winner === "X" ? playerX : playerO} Wins! 🎉`
                : "It's a Draw 🤝"}
            </h3>
            <div className="modal-actions">
              <button className="modal-btn" onClick={resetGame}>Restart</button>
              <button className="modal-btn" onClick={() => navigate("/leaderboard")}>Leaderboard</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
