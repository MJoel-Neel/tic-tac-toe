import { useEffect, useMemo } from "react"
import { useBoardMapper, useBoardSize, usehasBeenInferred, useInitializeBoardMapper, useIsWinner, useSetHasBeenInferred, useSetIsTie, useSetIsWinner, useToggleTurnOf, useTurnOf } from "../store/xoxo/xoxo.store.selector"
import { XOXO } from "../services/xoxo/xoxo.service"


export default function useXoxo() {
    //STORE
    const setIsWinner = useSetIsWinner()
    const toggleTurnOf = useToggleTurnOf()
    const turnOf = useTurnOf()
    const setIsTie = useSetIsTie()
    const initializeBoardMapper = useInitializeBoardMapper()
    const boardMapper = useBoardMapper()
    const boardSize = useBoardSize()
    const isWinner = useIsWinner()
    const hasBeenInferred = usehasBeenInferred()
    const setHasBeenInferred = useSetHasBeenInferred()

    //LOCAL STATE

    //MEMO
    const xoxo = useMemo(() => {
        return new XOXO(boardMapper)
    }, [boardMapper, hasBeenInferred])

    //EFFECT 
    useEffect(() => {
        initializeBoardMapper()
    }, [boardSize])


   useEffect(() => {
    if(!hasBeenInferred) return;
        checkBoardState()
        setHasBeenInferred(false)
    }, [hasBeenInferred])
    

    const checkBoardState = () => {
        const tie = xoxo.isTie()
        if (tie) {
            setIsTie(true)
            return;
        }

        const winner = checkWinner()
        if (!winner) {
            setIsWinner({ status: false, winner: null })
            toggleTurnOf()
            return;
        }
        setIsWinner({ status: true, winner: turnOf })
    }

    const checkWinner = () => {
        const winner = xoxo.isWinner()
        if (!winner.prefix) return null;
        return winner.prefix
    }


    return {
        boardMapper,
        turnOf,
        boardSize,
        isWinner
    }

}