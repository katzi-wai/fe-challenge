import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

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

const api = {
  getOrCreatePlayer: (playerName: string): Promise<Player> =>
    ipcRenderer.invoke('get-or-create-player', playerName),
  startGame: (playerId: number, startingBalance: number): Promise<GameResult> =>
    ipcRenderer.invoke('start-game', playerId, startingBalance),
  endGame: (gameId: number, endingBalance: number): Promise<void> =>
    ipcRenderer.invoke('end-game', gameId, endingBalance),
  recordSpin: (
    gameId: number,
    symbols: string,
    betAmount: number,
    winAmount: number
  ): Promise<SpinResult> =>
    ipcRenderer.invoke('record-spin', gameId, symbols, betAmount, winAmount),
  getLeaderboard: (): Promise<LeaderboardEntry[]> => ipcRenderer.invoke('get-leaderboard')
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
