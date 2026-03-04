import { SafeAreaView, StyleSheet, Text, Pressable, View } from 'react-native';
import { useMemo, useState } from 'react';

type Player = 'X' | 'O';
type CellValue = Player | null;
type Winner = Player | 'Draw' | null;

const WINNING_LINES: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(board: CellValue[]): Player | null {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Winner>(null);

  const statusMessage = useMemo(() => {
    if (winner === 'Draw') {
      return "It's a draw!";
    }

    if (winner) {
      return `Winner: ${winner}`;
    }

    return `Player ${currentPlayer}'s turn`;
  }, [currentPlayer, winner]);

  const handleCellPress = (index: number) => {
    if (board[index] || winner) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;

    const gameWinner = calculateWinner(nextBoard);

    setBoard(nextBoard);

    if (gameWinner) {
      setWinner(gameWinner);
      return;
    }

    if (nextBoard.every((cell) => cell !== null)) {
      setWinner('Draw');
      return;
    }

    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>
      <Text style={styles.status}>{statusMessage}</Text>

      <View style={styles.board}>
        {board.map((cell, index) => (
          <Pressable
            key={index}
            style={({ pressed }) => [styles.cell, pressed && styles.cellPressed]}
            onPress={() => handleCellPress(index)}
            accessibilityRole="button"
            accessibilityLabel={`Cell ${index + 1}`}
          >
            <Text style={styles.cellText}>{cell}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={({ pressed }) => [styles.resetButton, pressed && styles.resetButtonPressed]} onPress={resetGame}>
        <Text style={styles.resetButtonText}>New Game</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111827',
  },
  status: {
    fontSize: 20,
    marginBottom: 20,
    color: '#374151',
    fontWeight: '600',
  },
  board: {
    width: 276,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 24,
  },
  cell: {
    width: 88,
    height: 88,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cellPressed: {
    transform: [{ scale: 0.98 }],
    backgroundColor: '#E5E7EB',
  },
  cellText: {
    fontSize: 38,
    fontWeight: '700',
    color: '#111827',
  },
  resetButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  resetButtonPressed: {
    opacity: 0.85,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
