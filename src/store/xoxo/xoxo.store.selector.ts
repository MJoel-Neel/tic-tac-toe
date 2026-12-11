import { xoxoStore } from './xoxo.store'

//STATES
export function useBoardSize() {
    return xoxoStore((state) => state.boardSize)
}
export function usePlayer() {
    return xoxoStore((state) => state.player)
}
export function useOpponent() {
    return xoxoStore((state) => state.opponent)
}
export function useBoardMapper() {
    return xoxoStore((state) => state.boardMapper)
}export function useTurnOf() {
    return xoxoStore((state) => state.turnOf)
}
export function useTheme() {
    return xoxoStore((state) => state.theme)
}
export function useComputer() {
    return xoxoStore((state) => state.computer)
}
export function useIsWinner() {
    return xoxoStore((state) => state.isWinner)
}
export function useIsTie() {
    return xoxoStore((state) => state.isTie)
}
export function useIsThinking() {
    return xoxoStore((state) => state.isThinking)
}
export function usehasBeenInferred() {
    return xoxoStore((state) => state.hasBeenInferred)
}
export function useScore() {
    return xoxoStore((state) => state.score)
}

//ACTIONS
export function useSetBoardSize() {
    return xoxoStore((state) => state.setBoardSize)
}
export function useSetPlayer() {
    return xoxoStore((state) => state.setPlayer)
}
export function useSetOpponent() {
    return xoxoStore((state) => state.setOpponent)
}
export function useToggleTurnOf() {
    return xoxoStore((state) => state.toggleTurnOf)
}
export function useInitializeBoardMapper() {
    return xoxoStore((state) => state.initializeBoardMapper)
}
export function useInferBoardMapper() {
    return xoxoStore((state) => state.inferBoardMapper)
}
export function useRefresh() {
    return xoxoStore((state) => state.refresh)
}
export function useReset() {
    return xoxoStore((state) => state.reset)
}
export function useSetTheme() {
    return xoxoStore((state) => state.setTheme)
}
export function useSetComputer() {
    return xoxoStore((state) => state.setComputer)
}
export function useSetIsWinner() {
    return xoxoStore((state) => state.setIsWinner)
}
export function useSetIsTie() {
    return xoxoStore((state) => state.setIsTie)
}
export function useSetIsThinking() {
    return xoxoStore((state) => state.setIsThinking)
}
export function useSetHasBeenInferred() {
    return xoxoStore((state) => state.setHasBeenInferred)
}
export function useSetScore() {
    return xoxoStore((state) => state.setScore)
}
export function useInitScore() {
    return xoxoStore((state) => state.initScore)
}