import React from "react";
import { SAFE_ZONES, START_POSITIONS } from "../constants/gameConfig";

const Cell = ({ col, row, pathIndex, type, color }) => {
  // Determine if it's a start cell
  const isStart = Object.values(START_POSITIONS).includes(pathIndex);
  const isSafe = SAFE_ZONES.includes(pathIndex);

  // Find which color's start cell this is
  let startColor = null;
  if (isStart) {
    startColor = Object.keys(START_POSITIONS).find(
      (k) => START_POSITIONS[k] === pathIndex,
    );
  }

  const colorMaps = {
    red: "bg-ludo-red",
    green: "bg-ludo-green",
    yellow: "bg-ludo-yellow",
    blue: "bg-ludo-blue",
  };

  // Base classes for a cell
  let bgClass = "bg-white";

  if (type === "homePath") {
    bgClass = colorMaps[color];
  } else if (isStart) {
    bgClass = colorMaps[startColor];
  } else if (isSafe) {
    bgClass = "bg-gray-400"; // safe zone
  }

  return (
    <div
      className={`border border-gray-300 flex items-center justify-center relative shadow-sm ${bgClass}`}
      style={{
        gridColumnStart: col + 1,
        gridRowStart: row + 1,
      }}
    >
      {isSafe && !isStart && (
        <span className="text-2xl text-gray-700 opacity-60 pointer-events-none select-none">
          ★
        </span>
      )}
      {isStart && (
        <span className="text-2xl text-white opacity-80 pointer-events-none select-none">
          ★
        </span>
      )}
    </div>
  );
};

export default React.memo(Cell);
