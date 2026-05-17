import "react";
import HomeYard from "./HomeYard";
import Cell from "./Cell";
import Token from "./Token";
import { PATH, HOME_PATHS, PLAYERS } from "../constants/gameConfig";

const Board = ({ tokens, movableTokens, onMoveToken, getGlobalPosition }) => {
  return (
    <div className="relative w-full max-w-150 aspect-square grid grid-cols-15 grid-rows-15 gap-px bg-slate-300 p-2 rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.5)] border-8 border-slate-800 mx-auto box-border">
      {/* Home Yards */}
      <HomeYard color="red" />
      <HomeYard color="green" />
      <HomeYard color="yellow" />
      <HomeYard color="blue" />

      {/* Center Home Triangles */}
      <div className="col-start-7 col-end-10 row-start-7 row-end-10 relative bg-white">
        <div
          className="absolute inset-0 bg-ludo-red shadow-inner"
          style={{ clipPath: "polygon(0 0, 50% 50%, 0 100%)" }}
        ></div>
        <div
          className="absolute inset-0 bg-ludo-green shadow-inner"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 50%)" }}
        ></div>
        <div
          className="absolute inset-0 bg-ludo-yellow shadow-inner"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 50% 50%)" }}
        ></div>
        <div
          className="absolute inset-0 bg-ludo-blue shadow-inner"
          style={{ clipPath: "polygon(0 100%, 100% 100%, 50% 50%)" }}
        ></div>
      </div>

      {/* Path Cells */}
      {PATH.map((coord, index) => (
        <Cell
          key={`path-${index}`}
          col={coord[0]}
          row={coord[1]}
          pathIndex={index}
          type="track"
        />
      ))}

      {/* Home Path Cells */}
      {PLAYERS.map((color) =>
        HOME_PATHS[color].map((coord, i) => (
          <Cell
            key={`homepath-${color}-${i}`}
            col={coord[0]}
            row={coord[1]}
            type="homePath"
            color={color}
          />
        )),
      )}

      {/* Render all Tokens */}
      {tokens.map((token) => (
        <Token
          key={token.id}
          token={token}
          isMovable={movableTokens.includes(token.id)}
          onMove={() => onMoveToken(token.id)}
          getGlobalPosition={getGlobalPosition}
          tokens={tokens}
        />
      ))}
    </div>
  );
};

export default Board;
