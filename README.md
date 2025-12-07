# Tic Tac Toe Game

A simple Tic Tac Toe game built with Python and Flask.

## Features

- Classic 3x3 Tic Tac Toe gameplay
- Two-player local game (Player X vs Player O)
- Automatic turn switching
- Win detection (rows, columns, diagonals)
- Draw detection
- Reset game functionality

## Requirements

- Python 3.x
- Flask

## Prerequisites

Before you can run this game, you need to install Python on your system:

1. Download Python from the official website: https://www.python.org/downloads/
2. During installation, make sure to check "Add Python to PATH" option
3. Verify installation by opening a new terminal/command prompt and typing:
   ```
   python --version
   ```
   or
   ```
   python3 --version
   ```

## Installation

1. Clone or download this repository
2. Install the required dependencies:
   ```
   pip install -r requirements.txt
   ```
   If pip is not recognized, try:
   ```
   python -m pip install -r requirements.txt
   ```

## Running the Game

1. Navigate to the project directory
2. Run the Flask application:
   ```
   python app.py
   ```
   If python is not recognized, try:
   ```
   python3 app.py
   ```
3. Open your web browser and go to `http://127.0.0.1:5000`

## How to Play

1. Player X goes first
2. Click on any empty cell to place your mark
3. Players alternate turns automatically
4. The game ends when:
   - A player gets three in a row (horizontally, vertically, or diagonally)
   - All cells are filled (draw)
5. Click "Reset Game" to start a new game

## Project Structure

```
tic-tac-toe/
│
├── app.py              # Flask application and game logic
├── requirements.txt    # Python dependencies
├── README.md           # This file
├── templates/
│   └── index.html      # Main HTML template
└── static/
    ├── style.css       # CSS styling
    └── script.js       # JavaScript functionality
```