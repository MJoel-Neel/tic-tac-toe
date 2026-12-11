import { Gamepad2, Minus, Plus } from "lucide-react"
import { useOpponent, usePlayer } from "../../store/xoxo/xoxo.store.selector"
import PlayerQuickInfo from "./common/playerQuickInfo"
import { useEffect, useState } from "react"
import versus from '../../assets/versus.svg'

export default function GameInfo() {
    const player = usePlayer()
    const opponent = useOpponent()
    //LOCAL STATE
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const toggleIsOpen = () => setIsOpen(!isOpen)

    //EFFECT
    useEffect(() => {
        const root = window;
        if (!root) return;
        const handleResize = () => {
            const width = window.innerWidth;
            if (width >= 775) {
                setIsOpen(true)
                return;
            };
            setIsOpen(false)
        }
        root.addEventListener('resize', handleResize)
        return () => root.removeEventListener('resize', handleResize)
    }, [])

    return <div className="w-full">
        <div className="flex gap-2 items-center mb-3
        text-sm w-fit bg-blue-600/20 cursor-pointer py-0.5 rounded px-7"
            onClick={toggleIsOpen}>
            <Gamepad2 size={20} className="text-info" />
            <p className="font-bold ">Current Game Info</p>
            {isOpen ? <Minus size={20} className="text-neutral-500" /> : <Plus size={20} className="text-neutral-500" />}
        </div>

        {isOpen && <div className="grid gap-1 grid-cols-1
        md:grid-cols-[4fr_2fr_4fr] align-items-center ">
            <div> <PlayerQuickInfo PlayerInfo={player} className="text-xs lg:text-sm" /> </div>


            <div className="font-extrabold items-center
            flex justify-center text-error/70 text-3xl">
                {versus ?
                    <img src={versus} alt="Versus"
                        className="w-10 h-10" />
                    :
                    'VS'
                }

            </div>

            <div className="flex justify-end"> <PlayerQuickInfo PlayerInfo={opponent} className="text-xs lg:text-sm " /> </div>
        </div>
        }
    </div>


}