import { useEffect, useRef, useState } from "react"
import Computer from "../services/computer/computer.service"
import { useBoardMapper, useComputer, useInferBoardMapper, useOpponent, useSetIsThinking, useTurnOf } from "../store/xoxo/xoxo.store.selector"


export default function useComputering(
    delay: number = 300
) {
    //STORE
    const boardMapper = useBoardMapper()
    const { prefix } = useOpponent()
    const { state, level } = useComputer()
    const setIsThinking = useSetIsThinking()
    const turnOf = useTurnOf()
    const inferBoardMapper = useInferBoardMapper()


    //LOCAL STATE
    const [field, setField] = useState<number>(0)


    //REF
    const isScreen = useRef<boolean>(true)
    const computer = useRef<Computer | null>(null)

    ////INIT COMPUTERING 
    useEffect(() => {
        computer.current = new Computer(boardMapper, level, prefix)
    }, [level, prefix, boardMapper])


    //EFFECT
    useEffect(() => {
        if (state === 'off') return;
        if (turnOf.prefix !== prefix) return;

        setIsThinking(true)
        const timer = async () => {
            await new Promise(resolve => setTimeout(resolve, delay))
            await think()
        }
        timer()


    }, [state, setIsThinking, turnOf.prefix])

    useEffect(() => {
        isScreen.current = true;
        return () => { isScreen.current = false }
    }, [])

    //FUNCTION
    const think = () => {
        if(!isScreen.current) return
        if (!computer.current) return;
        const outputField = computer.current.go()
        if (typeof (outputField) !== 'number') return;
        setField(outputField)
        inferBoardMapper(outputField, turnOf.prefix)
        setIsThinking(false)
    }

    return { field }

}