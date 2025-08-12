import { ElectronAPI } from '@electron-toolkit/preload'

interface Player {
  player_id: number
  name: string
  created_at: string
  highest_balance: number
  total_spins: number
}

interface LeaderboardEntry {
  name: string
  highest_balance: number
  total_spins: number
}

interface GameResult {
  gameId: number
}

interface SpinResult {
  spinId: number
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      getOrCreatePlayer: (playerName: string) => Promise<Player>
      startGame: (playerId: number, startingBalance: number) => Promise<GameResult>
      endGame: (gameId: number, endingBalance: number) => Promise<void>
      recordSpin: (
        gameId: number,
        symbols: string,
        betAmount: number,
        winAmount: number
      ) => Promise<SpinResult>
      getLeaderboard: () => Promise<LeaderboardEntry[]>
    }
  }
}
