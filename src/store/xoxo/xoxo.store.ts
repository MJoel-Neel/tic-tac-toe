import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type Prefix = 'X' | 'O' | null
export type BoardMap = Map<number, { prefix: Prefix }>
export type Player = { prefix: Prefix, name: string, label: 'player' | 'opponent' }
export type Theme = 'dark' | 'light';
export type Level = 'high' | 'medium' | 'easy'
export type ComputerState = 'off' | 'on'
export interface Computer {
    state: ComputerState;
    level: Level
}
export type IsWinner = { status: boolean, winner: Player | null }
export interface Score {
    player: number,
    opponent: number,
    computer: number,
    Cplayer: number
}

interface XoxoStoreState {
    boardSize: number,
    player: Player,
    opponent: Player,
    boardMapper: BoardMap,
    turnOf: Player,
    theme: Theme,
    computer: Computer,
    isWinner: IsWinner,
    isTie: boolean,
    isThinking: boolean,
    hasBeenInferred: boolean,
    score: Score
}
interface XoxoStoreAction {
    setBoardSize: (boardSize: number) => void,
    setPlayer: (player: Partial<Player>) => void,
    setOpponent: (opponent: Partial<Player>) => void,
    inferBoardMapper: (key: number, prefix: Prefix) => void,
    toggleTurnOf: () => void,
    initializeBoardMapper: () => void,
    refresh: () => void,
    reset: () => void,
    setTheme: (theme: Theme) => void,
    setComputer: (computer: Partial<Computer>) => void
    setIsWinner: (isWinner: IsWinner) => void,
    setIsTie: (isTie: boolean) => void,
    setIsThinking: (isThinking: boolean) => void,
    setHasBeenInferred: (hasBeenInferred: boolean) => void,
    setScore: (score: Partial<Score>) => void,
    initScore: () => void
}


type XoxoStore = XoxoStoreState & XoxoStoreAction

export const xoxoStore = create<XoxoStore>()(
    persist(
    (set, get) => ({
    //STATES
    boardSize: 9,
    player: { prefix: 'X', name: 'player', label: 'player' },
    opponent: { prefix: 'O', name: 'opponent', label: 'opponent' },
    boardMapper: new Map(),
    turnOf: { prefix: 'X', name: '', label: 'player' },
    theme: 'dark',
    computer: {
        state: 'on',
        level: 'easy',
    },
    isWinner: { status: false, winner: null },
    isTie: false,
    isThinking: false,
    hasBeenInferred: false,
    score: { player: 0, opponent: 0, computer: 0, Cplayer: 0 },

    //ACTIONS
    setBoardSize: (boardSize) => set({boardSize}),
    setPlayer: (value) => set(state => ({ player: { ...state.player, ...value } })),
    setOpponent: (value) => set(state => ({ opponent: { ...state.opponent, ...value } })),
    toggleTurnOf: () => {
        const currentStarter = get().turnOf.label
        switch (currentStarter) {
            case 'opponent':
                const player = get().player
                set({ turnOf: player })
                break;
            case 'player':
                const opponent = get().opponent
                set({ turnOf: opponent })
                break;
        }
    },

    inferBoardMapper: (key, label) => {
        if (get().boardMapper.has(key)) {
            get().boardMapper.set(key, { prefix: label })
            set({ hasBeenInferred: true })
            return;
        }
        set({ hasBeenInferred: false })
    },
    initializeBoardMapper: () => {
        const size = get().boardSize
        const player = get().player
        const boardMap: BoardMap = new Map()
        for (let i = 0; i < size; i++) {
            const key = i + 1
            boardMap.set(key, { prefix: null })
        }

        set({ boardMapper: boardMap })
        set({ isWinner: { status: false, winner: null } })
        set({ turnOf: { ...player } })
    },
    refresh: () => {
        get().initializeBoardMapper()
        set({ isTie: false })
        set({ isThinking: false })

    },
    reset: () => {
        get().refresh()
        get().initScore()
    },
    setTheme: (value) => set({ theme: value }),
    setComputer: (computer) => set((state) => ({ computer: { ...state.computer, ...computer } })),
    setIsWinner: (isWinner) => set({ isWinner }),
    setIsTie: (isTie) => set({ isTie }),
    setIsThinking: (isThinking) => set({ isThinking }),
    setHasBeenInferred: (hasBeenInferred) => set({ hasBeenInferred }),
    setScore: (score) => set((state) => ({ score: { ...state.score, ...score } })),
    initScore: () => set({ score: { player: 0, opponent: 0, computer: 0, Cplayer: 0 } })
}), 
{
    name: 'ticTactoe-storage',
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
        theme: state.theme,
        boardSize: state.boardSize,
        opponent: state.opponent,
        player: state.player,
        score: state.score,
        computer: state.computer
    })
    
})
)


