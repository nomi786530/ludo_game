# 🎲 React Ludo Game

A fully functional, modern, 4-player Ludo game built from scratch using **React.js** and **Tailwind CSS v4**. It relies entirely on standard React hooks for state management and CSS Grid for a robust, mathematically perfect layout.

## 🚀 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Run the Development Server:**
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

---

## 📁 Code Structure

The project is structured in a highly modular way to separate the UI presentation from the core game engine logic:

- **`src/App.jsx`**: The root component. It integrates the custom game logic hook (`useLudoLogic`) and wraps the `Board` and `Dice` components in a visually appealing dark-themed layout.
- **`src/constants/gameConfig.js`**: The single source of truth for the board's mathematical mapping. It defines the exact `[x, y]` coordinates for the 52 path cells, safe zones, home paths, and player starting bases across a 15x15 grid.
- **`src/hooks/useLudoLogic.js`**: The **core game engine**. A custom React hook that manages the entire state of the game, including player turns, dice rolling, token movement, and win detection.
- **`src/components/Board.jsx`**: Orchestrates the 15x15 CSS Grid. It renders the home yards, track cells, center triangles, and dynamically places the tokens based on their state.
- **`src/components/HomeYard.jsx`**: Renders the 4 colored bases where tokens reside before entering the active board.
- **`src/components/Cell.jsx`**: Represents an individual square on the track (safe zones, start cells, or home paths).
- **`src/components/Token.jsx`**: Represents a player's piece. It listens for clicks and uses dynamic scaling/offsets to visually cluster multiple tokens if they land on the exact same cell.
- **`src/components/Dice.jsx`**: Handles the interactive rolling mechanism and displays the active turn.

---

## ⚙️ Core Game Logic & Flow

The rules engine is implemented primarily in `useLudoLogic.js`. Here are the core **logics** defining the flow of the game:

### 1. **Dice Roll & Turn Mechanics**
- Players take turns sequentially (Red → Green → Yellow → Blue).
- When the **Dice is Rolled**, the hook checks if the current player has any valid moves via the `getMovableTokens` function. 
- **Auto-Pass Logic**: If a player rolls the dice and absolutely no tokens can move (e.g., they roll a 4 but all their tokens are locked in the base), the system waits 1 second and **automatically passes the turn** to the next player.
- **Extra Turns**: A player is granted an extra turn if they **roll a 6**, **capture an opponent**, or **send a token to the center finish line**.

### 2. **Token Movement & Statuses**
Tokens exist in one of four states:
- **`home`**: Locked inside the base yard. A player **must roll a 6** to transition a token from `home` to `active`.
- **`active`**: Moving along the 52-cell continuous outer track. The token's position is tracked as an integer from `0` to `50` representing the number of steps taken.
- **`homePath`**: Once a token completes a full lap (exceeds 50 steps), it enters its specific colored home path. It must roll the **exact number** required to reach the end (step 5).
- **`finished`**: Reached the absolute center. Finished tokens dynamically cluster in their respective central colored triangle.

### 3. **Collision Detection (Capturing)**
When a token moves, the engine calculates its final absolute coordinate on the 15x15 grid. 
- It cross-references this coordinate with the positions of all active opponent tokens.
- **Safe Zones**: If the coordinate is included in the `SAFE_ZONES` array (which includes the 4 starting squares and 4 star squares), collisions are ignored.
- **Capture Logic**: If the cell is **not** a safe zone, any opponent token occupying that exact same cell is instantly reset to `position: -1` and `status: 'home'`, and the capturing player gets an **extra turn**.

### 4. **Race Condition Prevention**
To prevent users from clicking rapidly and breaking the turn sequence (e.g., clicking a token twice before the animation finishes), the hook **immediately consumes the dice value** (`setDiceValue(null)` and `setDiceRolled(false)`) the millisecond a valid move is initiated. This guarantees bulletproof stability across fast interactions.

### 5. **Overlap Logic (Visuals)**
When multiple tokens reside on the exact same square, the `Token.jsx` component recalculates their scale and dynamically shifts their `X/Y` offsets via CSS transforms. This ensures up to 4 tokens can comfortably sit in a single square (such as a safe zone) without completely hiding one another.

### 6. **Winning Condition**
A `useEffect` hook constantly monitors the token array. If it detects that all **4 tokens** of a single color have achieved the `finished` status, the game immediately ends and a **Winner UI** is presented, freezing further dice rolls.
