import { useState, useCallback, useEffect } from "react";
import { PLAYERS, START_POSITIONS, SAFE_ZONES } from "../constants/gameConfig";

const generateInitialTokens = () => {
  const tokens = [];
  PLAYERS.forEach((color) => {
    for (let i = 0; i < 4; i++) {
      tokens.push({
        id: `${color}-${i}`,
        color,
        status: "home", // 'home', 'active', 'homePath', 'finished'
        position: -1, // steps taken on board (0-50), or homePath index (0-4)
      });
    }
  });
  return tokens;
};

export const useLudoLogic = () => {
  const [tokens, setTokens] = useState(generateInitialTokens());
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceValue, setDiceValue] = useState(null);
  const [diceRolled, setDiceRolled] = useState(false);
  const [winner, setWinner] = useState(null);

  const currentPlayer = PLAYERS[currentPlayerIndex];

  // Helper: get global track index for a token based on its steps
  const getGlobalPosition = (color, steps) => {
    if (steps < 0 || steps > 50) return null;
    const startIndex = START_POSITIONS[color];
    return (startIndex + steps) % 52;
  };

  // Helper: check which tokens can currently be moved
  const getMovableTokens = useCallback(() => {
    if (!diceRolled || !diceValue) return [];

    return tokens
      .filter((t) => {
        if (t.color !== currentPlayer) return false;

        if (t.status === "home") {
          return diceValue === 6; // Needs a 6 to come out
        }

        if (t.status === "active") {
          return t.position + diceValue <= 56; // Max 50 (track) + 5 (homePath) + 1 (finish)
        }

        if (t.status === "homePath") {
          return t.position + diceValue <= 5; // Must reach exactly 5 to finish
        }

        return false;
      })
      .map((t) => t.id);
  }, [tokens, currentPlayer, diceRolled, diceValue]);

  // Pass turn to the next player
  const passTurn = useCallback(() => {
    setDiceValue(null);
    setDiceRolled(false);
    setCurrentPlayerIndex((prev) => (prev + 1) % 4);
  }, []);

  // Handle dice roll
  const rollDice = () => {
    if (diceRolled || winner) return;

    const value = Math.floor(Math.random() * 6) + 1;
    setDiceValue(value);
    setDiceRolled(true);
  };

  // Check valid moves after dice roll; auto-pass if none
  useEffect(() => {
    let timer;
    if (diceRolled && getMovableTokens().length === 0) {
      timer = setTimeout(() => {
        passTurn();
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [diceRolled, diceValue, getMovableTokens, passTurn]);

  // Handle checking for winner
  useEffect(() => {
    const isWinner = PLAYERS.find(
      (color) =>
        tokens.filter((t) => t.color === color && t.status === "finished")
          .length === 4,
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isWinner) setWinner(isWinner);
  }, [tokens]);

  const moveToken = (tokenId) => {
    if (!diceRolled || !diceValue) return;

    const movableIds = getMovableTokens();
    if (!movableIds.includes(tokenId)) return;

    // Immediately consume the dice to prevent double-clicks
    const currentDiceValue = diceValue;
    setDiceRolled(false);
    setDiceValue(null);

    let extraTurn = currentDiceValue === 6;
    let captured = false;

    let newTokens = [...tokens];
    const tokenIndex = newTokens.findIndex((t) => t.id === tokenId);
    const token = { ...newTokens[tokenIndex] };

    // 1. Calculate new position
    if (token.status === "home") {
      token.status = "active";
      token.position = 0; // Starts at 0 steps
    } else if (token.status === "active") {
      const newSteps = token.position + currentDiceValue;
      if (newSteps > 50) {
        const homePathSteps = newSteps - 51;
        if (homePathSteps === 5) {
          token.status = "finished";
          extraTurn = true; // Extra turn for finishing
        } else {
          token.status = "homePath";
          token.position = homePathSteps;
        }
      } else {
        token.position = newSteps;
      }
    } else if (token.status === "homePath") {
      const newSteps = token.position + currentDiceValue;
      if (newSteps === 5) {
        token.status = "finished";
        extraTurn = true;
      } else {
        token.position = newSteps;
      }
    }

    // 2. Collision Detection
    if (token.status === "active") {
      const globalPos = getGlobalPosition(token.color, token.position);

      // If it's not a safe zone, check for opponents
      if (!SAFE_ZONES.includes(globalPos)) {
        newTokens = newTokens.map((t) => {
          if (t.color !== token.color && t.status === "active") {
            const tGlobalPos = getGlobalPosition(t.color, t.position);
            if (tGlobalPos === globalPos) {
              captured = true;
              return { ...t, status: "home", position: -1 }; // Send to home
            }
          }
          return t;
        });
      }
    }

    if (captured) extraTurn = true;
    newTokens[tokenIndex] = token;

    // Update state synchronously
    setTokens(newTokens);

    // 3. Resolve turn state after animation
    setTimeout(() => {
      if (!extraTurn) {
        setCurrentPlayerIndex((prev) => (prev + 1) % 4);
      }
    }, 500);
  };

  return {
    tokens,
    currentPlayer,
    diceValue,
    diceRolled,
    winner,
    rollDice,
    moveToken,
    movableTokens: getMovableTokens(),
    getGlobalPosition,
  };
};
