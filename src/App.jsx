import React from "react";
import { Routes, Route } from "react-router-dom";
import TicTacToe from "./pages/TicTacToe";
import LeaderBoard from "./pages/Leaderboard";

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<TicTacToe />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
      </Routes>
  );
}


      
  