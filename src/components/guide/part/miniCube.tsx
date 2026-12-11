import type { Prefix } from "../../../store/xoxo/xoxo.store";

interface MiniCubeProps {
    x?: number[],
    o?: number[],
    boardsize: number,
    className?: string
}

export default function MiniCube(
    { x = [], o = [], boardsize, className }: MiniCubeProps
) {
    const gameMapper: Map<number, Prefix> = new Map()
    const squarePerRow = Math.floor(Math.sqrt(boardsize))

    const init = () => {
        Array.from({ length: boardsize }, (_, i) => i + 1).map((key) => {
            gameMapper.set(key, null)
        })
    }
    init()

    if (x.length > 0) {
        x.map(key => {
            gameMapper.set(key, 'X')
        })
    }
    if (o.length > 0) {
        o.map(key => {
            gameMapper.set(key, 'O')
        })
    }







    return <div className="grid  p-2
    place-items-center max-w-60 rounded-lg gap-2 bg-base-100 grid-cols-4"
    style={{gridTemplateColumns: `repeat(${squarePerRow}, minmax(10px, 1fr))`}}>
        {Array.from({ length: boardsize }, (_, i) => {
            const key = i + 1
            const value = gameMapper.get(key) ?? null
            return <div className={`rounded bg-base-200 w-10 h-10 flex 
                text-lg text-neutral-400 font-bold ${value ? 'bg-warning' : ''}
                justify-center items-center ${className}`} key={key}> {value} </div>
        })

        }
    </div>
}