import React, { useState } from 'react';
import './styles.css';

export default function TicTacToy() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  function handleSquareClick(index) {
    if (board[index] || winner) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';

    setBoard(newBoard);
    setIsXNext(!isXNext);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  }

  let statusMessage;
  if (winner) {
    statusMessage = `🎉 Winner: ${winner}`;
  } else if (isDraw) {
    statusMessage = "🤝 It's a Draw!";
  } else {
    statusMessage = `Next Player: ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div className="game-container">
      <h1>Tic-Tac-Toe</h1>
      <div className="status">{statusMessage}</div>

      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleSquareClick(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}

function calculateWinner(squares) {
  const winningLines = [
    new Array(0, 1, 2),
    new Array(3, 4, 5),
    new Array(6, 7, 8),
    new Array(0, 3, 6),
    new Array(1, 4, 7),
    new Array(2, 5, 8),
    new Array(0, 4, 8),
    new Array(2, 4, 6)
  ];

  for (let i = 0; i < winningLines.length; i++) {
    const a = winningLines[i][0];
    const b = winningLines[i][1];
    const c = winningLines[i][2];

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
