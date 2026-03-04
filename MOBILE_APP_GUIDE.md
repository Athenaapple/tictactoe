# Building a Mobile Tic Tac Toe App (Touchscreen)

This guide walks you through creating a **cross-platform mobile app** (iOS + Android) for Tic Tac Toe using **React Native + Expo**.

---

## 1) Define the MVP (Minimum Viable Product)

Start with a very small feature set:

- 3x3 game board
- Two-player local play on one device (tap to place X/O)
- Win/draw detection
- Reset / New game button

Optional next features:

- Score tracking (X wins, O wins, draws)
- Single-player mode vs simple AI
- Online multiplayer
- Animations / haptics / sound

---

## 2) Choose your stack

A beginner-friendly stack:

- **Framework**: React Native with Expo
- **Language**: TypeScript (recommended)
- **State**: React hooks (`useState`)
- **Navigation**: `expo-router` or React Navigation (only if needed)

Why this stack:

- One codebase for iOS and Android
- Fast setup
- Great DX and docs

---

## 3) Set up your development environment

1. Install Node.js (LTS)
2. Create project:
   ```bash
   npx create-expo-app tic-tac-toe-mobile --template
   ```
3. Enter the project:
   ```bash
   cd tic-tac-toe-mobile
   ```
4. Start the app:
   ```bash
   npm start
   ```
5. Run on device with Expo Go app (scan QR code) or simulator/emulator.

---

## 4) Design the game data model

Use these key pieces of state:

- `board`: array of 9 cells, each `null | 'X' | 'O'`
- `currentPlayer`: `'X' | 'O'`
- `winner`: `null | 'X' | 'O' | 'Draw'`

Winning line combinations:

- Rows: `[0,1,2]`, `[3,4,5]`, `[6,7,8]`
- Columns: `[0,3,6]`, `[1,4,7]`, `[2,5,8]`
- Diagonals: `[0,4,8]`, `[2,4,6]`

---

## 5) Build the UI layout

Create:

- Title area: "Tic Tac Toe"
- Status text:
  - "Player X's turn"
  - "Winner: O"
  - "It's a draw"
- 3x3 board using touchable cells
- Reset button

Touch components to use:

- `Pressable` or `TouchableOpacity`

Styling tips for touchscreens:

- Cell size at least ~80x80 for easy tapping
- Clear contrast colors
- Visual pressed state feedback
- Respect safe areas (`SafeAreaView`)

---

## 6) Implement core game logic

Core event flow:

1. User taps a cell
2. Ignore tap if:
   - cell already occupied
   - game already ended
3. Place current player's mark in tapped cell
4. Check for winner
5. If no winner, check for draw
6. Switch turns

Recommended function breakdown:

- `handleCellPress(index: number)`
- `calculateWinner(board)`
- `resetGame()`

Keep winner-checking logic in a pure function (easy to test).

---

## 7) Add quality and polish

After MVP works:

- Add score counters and rematch flow
- Add subtle animations when placing marks
- Add haptics (`expo-haptics`) on tap / win
- Add sound effects (`expo-av`)
- Add dark mode support

---

## 8) Test on real devices

Checklist:

- Tap responsiveness across all 9 cells
- Correct turn switching
- All 8 winning combinations work
- Draw state works
- Reset clears state correctly
- UI looks good on small and large phones

Also test orientation behavior (portrait-only vs responsive).

---

## 9) Prepare for release

1. Add app icon + splash screen
2. Update app metadata (name, package IDs)
3. Build release binaries with EAS:
   ```bash
   npx expo install eas-cli
   npx eas build --platform android
   npx eas build --platform ios
   ```
4. Submit to stores:
   - Google Play Console
   - Apple App Store Connect

---

## 10) Suggested learning sequence (fast path)

If you're new, do this order:

1. Build local two-player MVP
2. Add score tracking
3. Add single-player AI (minimax later)
4. Add online mode (Firebase/Supabase)
5. Add account/profile and match history

---

## Starter pseudocode

```ts
const [board, setBoard] = useState<(null | 'X' | 'O')[]>(Array(9).fill(null));
const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
const [winner, setWinner] = useState<null | 'X' | 'O' | 'Draw'>(null);

function handleCellPress(index: number) {
  if (board[index] || winner) return;

  const nextBoard = [...board];
  nextBoard[index] = currentPlayer;
  setBoard(nextBoard);

  const gameWinner = calculateWinner(nextBoard);
  if (gameWinner) {
    setWinner(gameWinner);
    return;
  }

  if (nextBoard.every((cell) => cell !== null)) {
    setWinner('Draw');
    return;
  }

  setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
}
```

---

## Next step you can do right now

Create the Expo app, render a 3x3 tappable grid, and get local two-player turns working first. That alone gives you a fully playable touchscreen Tic Tac Toe app.
