import "react";
import Board from "./components/Board";
import Dice from "./components/Dice";
import { useLudoLogic } from "./hooks/useLudoLogic";

function App() {
  const {
    tokens,
    currentPlayer,
    diceValue,
    diceRolled,
    winner,
    rollDice,
    moveToken,
    movableTokens,
    getGlobalPosition,
  } = useLudoLogic();

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 lg:p-8 font-sans overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-ludo-red opacity-10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-ludo-blue opacity-10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] bg-ludo-yellow opacity-10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 z-10 relative">
        {/* Controls / Info Section (Left Side) */}
        <div className="flex-1 w-full max-w-md flex flex-col items-center gap-8 order-1 lg:order-0">
          <div className="text-center">
            <h1 className="text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-linear-to-br from-ludo-red via-ludo-yellow to-ludo-green drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] tracking-tighter mb-2">
              LUDO Game
            </h1>
            <p className="text-slate-400 font-medium text-lg tracking-wide uppercase"></p>
          </div>

          <Dice
            currentPlayer={currentPlayer}
            diceValue={diceValue}
            onRoll={rollDice}
            diceRolled={diceRolled}
            winner={winner}
          />

          {winner && (
            <div className="p-6 bg-slate-800 rounded-3xl border-4 border-ludo-yellow shadow-[0_0_40px_rgba(234,179,8,0.5)] text-center w-full transform transition-all duration-500 scale-100 hover:scale-105">
              <h2 className="text-3xl font-black text-ludo-yellow mb-2 tracking-wider">
                🏆 WINNER! 🏆
              </h2>
              <p className="text-xl text-white font-bold mb-6">
                <span
                  className="uppercase drop-shadow-md"
                  style={{ color: `var(--color-ludo-${winner})` }}
                >
                  {winner}
                </span>{" "}
                Player
              </p>
              <button
                onClick={() => window.location.reload()}
                className="w-full py-4 bg-linear-to-r from-ludo-yellow to-ludo-red text-white text-lg font-black uppercase tracking-wider rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        {/* Game Board Section (Right Side) */}
        <div className="flex-[1.5] w-full max-w-2xl flex justify-center order-2 lg:order-0">
          <Board
            tokens={tokens}
            movableTokens={movableTokens}
            onMoveToken={moveToken}
            getGlobalPosition={getGlobalPosition}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
