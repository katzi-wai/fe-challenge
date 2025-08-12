# 🎰 Slot Machine Game

A modern, cross-platform slot machine game built with Electron, React, and TypeScript. Featuring beautiful animations, sound effects, persistent player data, and a leaderboard system.

## 🚀 How to Run the Game Locally

### Prerequisites

- **Node.js** (v18 or higher)
- **Yarn** or **npm** package manager

### Installation & Setup

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd webai-challenge
   ```

2. **Install dependencies**:
   ```bash
   yarn install
   # or
   npm install
   ```

3. **Start the development server**:
   ```bash
   yarn dev
   # or
   npm run dev
   ```

4. **The game will launch automatically** in a new Electron window

### Building for Production

Create distributable packages for different platforms:

```bash
# For Windows
yarn build:win

# For macOS
yarn build:mac

# For Linux
yarn build:linux
```

## 🎮 Game Features

### Core Gameplay
- **Classic Slot Machine**: 3-reel slot machine with fruit symbols (🍒 🍋 🍊)
- **Coin-Based System**: Start with 100 coins, spend 10 coins per spin
- **Winning Combinations**:
  - 3 matching symbols: 50 coins
  - 2 matching symbols: 20 coins
  - No matches: 0 coins
- **Game Over**: Automatic detection when coins run out

### Visual & Audio Experience
- **Smooth Animations**: Realistic spinning reel animations with proper physics
- **Sound Effects**: 
  - Spinning sound during reel motion
  - Win sound for successful combinations
  - Special jackpot sound for 3 matching symbols
- **Celebration Effects**: Confetti animation for jackpot wins
- **Responsive Design**: Optimized for desktop and mobile-like interfaces
- **Modern UI**: Clean, casino-themed design with vibrant colors

### Data Management
- **Persistent Player Data**: SQLite database stores all game information
- **Player Statistics**: Tracks highest balance and total spins
- **Game History**: Records every spin with outcomes and winnings
- **Multiple Players**: Support for multiple player profiles

### Interactive Features
- **Player Name System**: Custom player names with validation
- **Leaderboard**: Top 5 players ranked by highest balance achieved
- **Rules Modal**: Interactive payout table showing all winning combinations
- **Game Restart**: Start new games while preserving statistics
- **Real-time Updates**: Live coin counter and game state management

### Technical Features
- **Cross-Platform**: Runs on Windows, macOS, and Linux
- **Modern Stack**: 
  - Electron for desktop application framework
  - React 18 with TypeScript for type-safe UI development
  - Better-sqlite3 for fast, local database operations
  - Tailwind CSS for consistent, responsive styling
  - use-sound for audio management
- **Code Quality**: 
  - ESLint and Prettier for code formatting
  - TypeScript for type safety
  - Comprehensive error handling
- **Performance**: Optimized animations and efficient state management

## 🎯 Game Rules

1. **Starting**: Enter your player name to begin with 100 coins
2. **Spinning**: Click "Spin" button (costs 10 coins per spin)
3. **Winning**: Match symbols to win coins:
   - 🍒🍒🍒 or 🍋🍋🍋 or 🍊🍊🍊 = 50 coins
   - Any 2 matching symbols = 20 coins
   - No matches = 0 coins
4. **Jackpot**: 3 matching symbols trigger special effects and sounds
5. **Game Over**: When you run out of coins, start a new game to continue

## 🛠️ Development

### Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

### Available Scripts

```bash
# Development
yarn dev          # Start development server with hot reload

# Code Quality
yarn lint         # Run ESLint checks
yarn format       # Format code with Prettier

# Building
yarn build:win    # Build for Windows
yarn build:mac    # Build for macOS  
yarn build:linux  # Build for Linux
```

### Project Structure

```
src/
├── main/           # Electron main process
│   ├── database.ts # SQLite database operations
│   └── index.ts    # Main Electron process
├── preload/        # Electron preload scripts
├── renderer/       # React frontend
│   ├── components/ # React components
│   ├── assets/     # Static assets (sounds, styles)
│   └── App.tsx     # Main React application
└── resources/      # Application resources
    └── sounds/     # Game sound effects
```

---

**Enjoy the game and may the force be with you! 🍀**
