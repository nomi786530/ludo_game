import React, { useMemo } from "react";
import {
  PATH,
  HOME_PATHS,
  CENTER,
  HOME_YARD_POSITIONS,
} from "../constants/gameConfig";

const Token = ({ token, isMovable, onMove, getGlobalPosition, tokens }) => {
  const { color, id, status, position } = token;

  // Calculate coordinates on the 15x15 grid
  const coords = useMemo(() => {
    if (status === "home") {
      const idx = parseInt(id.split("-")[1]);
      return HOME_YARD_POSITIONS[color][idx];
    } else if (status === "active") {
      const globalPos = getGlobalPosition(color, position);
      return PATH[globalPos];
    } else if (status === "homePath") {
      return HOME_PATHS[color][position];
    } else if (status === "finished") {
      return CENTER[color];
    }
    return [0, 0];
  }, [status, color, id, position, getGlobalPosition]);

  // Handle overlaps on the same cell
  const overlappingTokens = useMemo(() => {
    if (status === "home") return [token];
    if (status === "finished") {
      return tokens.filter((t) => t.status === "finished" && t.color === color);
    }
    return tokens.filter((t) => {
      if (t.status === "home" || t.status === "finished") return false;
      if (status === "active" && t.status === "active") {
        return (
          getGlobalPosition(t.color, t.position) ===
          getGlobalPosition(color, position)
        );
      }
      if (status === "homePath" && t.status === "homePath") {
        return t.color === color && t.position === position;
      }
      return false;
    });
  }, [tokens, status, color, position, token, getGlobalPosition]);

  const overlapIdx = overlappingTokens.findIndex((t) => t.id === id);
  const totalOverlaps = overlappingTokens.length;

  const bgColors = {
    red: "bg-ludo-red",
    green: "bg-ludo-green",
    yellow: "bg-ludo-yellow",
    blue: "bg-ludo-blue",
  };

  let offsetStyle = {};
  let scaleClass = "scale-90";

  if (totalOverlaps > 1) {
    scaleClass = "scale-75";
    // Small offsets to make them all visible
    const offsets = [
      { x: -15, y: -15 },
      { x: 15, y: -15 },
      { x: -15, y: 15 },
      { x: 15, y: 15 },
    ];
    const offset = offsets[overlapIdx % 4];
    offsetStyle = {
      transform: `translate(${offset.x}%, ${offset.y}%) scale(0.75)`,
    };
  }

  // Animation and interactivity classes
  const interactiveClasses = isMovable
    ? "animate-bounce-short ring-4 ring-white shadow-[0_0_15px_rgba(255,255,255,1)] z-30"
    : "shadow-md z-20";

  return (
    <div
      onClick={isMovable ? onMove : undefined}
      className={`
        rounded-full flex items-center justify-center 
        transition-all duration-300 ease-in-out border-2 border-white
        ${bgColors[color]} ${interactiveClasses} ${totalOverlaps <= 1 ? scaleClass : ""}
        ${isMovable ? "cursor-pointer hover:scale-100" : "cursor-default"}
      `}
      style={{
        gridColumnStart: coords[0] + 1,
        gridRowStart: coords[1] + 1,
        ...offsetStyle,
      }}
    >
      {/* Inner reflection to make token look 3D and premium */}
      <div className="w-[60%] h-[60%] rounded-full border-t-2 border-white opacity-50 absolute top-[10%]"></div>
      <div className="w-[30%] h-[30%] rounded-full bg-white opacity-40"></div>
    </div>
  );
};

export default React.memo(Token);
