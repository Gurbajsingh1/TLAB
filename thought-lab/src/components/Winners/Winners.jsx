import React, { useEffect, useState } from "react";
import { getAllWinners } from "../../http/index";
import { useNavigate } from "react-router-dom";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import "./Winners.css";

const Winners = () => {
  const [winners, setWinners] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWinners();
  }, []);

  const fetchWinners = async () => {
    try {
      const { data } = await getAllWinners();
      setWinners(data?.data);
    } catch (error) {
      console.error("Error fetching winners:", error);
    }
  };

  const handleAddWinner = () => {
    navigate("/add-winner");
  };

  return (
    <div className="winners-container">
      <div className="winners-header">
        <h1>🏆 Our Champions</h1>
        <button className="add-winner-btn" onClick={handleAddWinner}>
          ➕ Add Winner
        </button>
      </div>

      <div className="winner-grid">
        {winners?.map((winner) => (
          <div className="winner-card" key={winner?._id}>
            <img
              src={
                winner?.image
                  ? winner?.image
                  : "/placeholder.jpg"
              }
              alt={winner?.name}
            />
            <h3>{winner?.name}</h3>
            <p>{winner?.description}</p>
            <p>{winner?.branch}</p>
            <p>{winner?.year}</p>
            <p>{winner?.achievement}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Winners;
