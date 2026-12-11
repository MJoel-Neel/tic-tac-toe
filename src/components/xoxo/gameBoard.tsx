import { useEffect, useState } from 'react'
import BoardCube from './common/boardCube'
import { useInferBoardMapper, useIsThinking } from '../../store/xoxo/xoxo.store.selector'
import Thinking from './common/thinking'
import useXoxo from '../../hook/useXoxo'
import useComputering from '../../hook/useComputer'

 
export default function GameBoard() {
    //STORE  
    const inferBoardMapper = useInferBoardMapper()
    const isThinking = useIsThinking()

    //LOCAL STORE
    const [cubePerRange, setCubePerRange] = useState<number>(0)


    //HOOK
    const {
        boardMapper,
        turnOf,
        boardSize,
        isWinner
    } = useXoxo()

    const init = useComputering()


    //EFFECT
    useEffect(() => {
        setCubePerRange(Math.floor(Math.sqrt(boardSize)))
    }, [boardSize])



    //FUNCTION
    const handleCubeClick = (index: number) => {
        inferBoardMapper(index, turnOf.prefix);
    }



    return <div className='flex justify-center relative '>
        {isThinking &&
            <div className='absolute z-10 inset-0 bg-black/20 flex justify-center items-center'>
                <Thinking isThinking={true}
                    className='fill-orange-400 w-10 sm:w-20 h-10 sm:h-20' />
            </div>
        }

        <div className="p-2 relative aspect-square grid gap-2"
            style={{
                gridTemplateColumns: `repeat(${cubePerRange}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${cubePerRange}, minmax(0, 1fr))`
            }}>

            {isWinner.status && <span className='z-10 absolute inset-0 bg-black/20'></span>}
            {Array.from({ length: cubePerRange * cubePerRange }, (_, i) => {
                const key = i + 1;
                const v = boardMapper.get(key)?.prefix ?? null;
                return <BoardCube key={key} index={key} value={v} onCubeClick={handleCubeClick} />;
            })}
        </div>
    </div>
}