/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";

const Dice = ({ currentPlayer, diceValue, onRoll, diceRolled, winner }) => {
  const [isRolling, setIsRolling] = useState(false);
  const [displayValue, setDisplayValue] = useState(diceValue);

  // Sync display value with actual dice value, except when rolling
  useEffect(() => {
    if (!isRolling) {
      setDisplayValue(diceValue);
    }
  }, [diceValue, isRolling]);

  const handleRoll = () => {
    if (diceRolled || isRolling || winner) return;

    setIsRolling(true);

    // Fake rolling effect
    let rolls = 0;
    const interval = setInterval(() => {
      setDisplayValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls > 10) {
        clearInterval(interval);
      }
    }, 50);

    setTimeout(() => {
      clearInterval(interval);
      setIsRolling(false);
      onRoll(); // Actual roll logic
    }, 600);
  };

  const colors = {
    red: "text-ludo-red",
    green: "text-ludo-green",
    yellow: "text-ludo-yellow",
    blue: "text-ludo-blue",
  };

  const bgColors = {
    red: "bg-ludo-red",
    green: "bg-ludo-green",
    yellow: "bg-ludo-yellow",
    blue: "bg-ludo-blue",
  };

  const glowColors = {
    red: "shadow-[0_0_20px_#EF4444]",
    green: "shadow-[0_0_20px_#22C55E]",
    yellow: "shadow-[0_0_20px_#EAB308]",
    blue: "shadow-[0_0_20px_#3B82F6]",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6 sm:p-8 bg-slate-800 rounded-3xl shadow-2xl border-4 border-slate-700 w-full max-w-sm">
      <h2
        className={`text-2xl sm:text-3xl font-black uppercase tracking-widest drop-shadow-md ${colors[currentPlayer]}`}
      >
        {currentPlayer}'s Turn
      </h2>

      <div
        onClick={handleRoll}
        className={`
          w-24 h-24 sm:w-28 sm:h-28 rounded-3xl flex items-center justify-center text-5xl font-black text-white cursor-pointer select-none
          transition-all duration-300 transform border-b-8 border-r-4 border-black/20
          ${isRolling ? "animate-roll" : "hover:scale-105 active:scale-95 active:translate-y-2 active:border-b-0"}
          ${!diceRolled && !isRolling ? `${bgColors[currentPlayer]} ${glowColors[currentPlayer]}` : "bg-slate-600 border-slate-700 shadow-inner"}
          ${diceRolled && !isRolling && diceValue ? `${bgColors[currentPlayer]} opacity-80` : ""}
        `}
      >
        {displayValue || "🎲"}
      </div>

      <div className="text-slate-300 font-medium text-sm sm:text-base h-6">
        {winner ? (
          <span className="text-green-400 animate-pulse">
            Game Over! {winner} wins!
          </span>
        ) : diceRolled && !isRolling ? (
          <span className="animate-pulse">Select a valid token to move...</span>
        ) : (
          <span>Click the dice to roll</span>
        )}
      </div>
    </div>
  );
};

export default Dice;
