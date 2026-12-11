import type { Prefix } from "../../store/xoxo/xoxo.store"
import trophy from '../../assets/win.svg'
import lost from '../../assets/lost.svg'
import tie from '../../assets/game-controller.svg'
import Iconify from "./common/iconify"
import { Play } from "lucide-react"
import JSConfetti from 'js-confetti'



interface ReportProps {
    prefix: Prefix | 'tie',
    won: boolean,
    computer: boolean,
    className?: string,
    refresh?: () => void
}

export default function Report({
    prefix, won, computer, className, refresh
}: ReportProps) {
    //CONFETTI SETTING UP
    const jsConfetti = new JSConfetti()


    //LOCAL VARIABLES
    const iconsMapper = {
        won: trophy,
        lost: lost,
        tie: tie,
    }

    const label = prefix === 'tie' ? 'draw' :
        won ? 'won' : 'lost'

    const letter = prefix === 'tie' ? 'tie' : computer ? 'computer' : prefix

    if (label === 'won') {
        jsConfetti.addConfetti({
                emojis: ['🎉', '🏆', '⭐', '✨'],
                emojiSize: 20,
                confettiNumber: 20,
            });

    }

    return <div className={className}>
        <div className="grid grid-cols-2 gap-3
        w-9/10 mx-auto place-items-center mb-10 ">
            <Iconify letter={letter} />
            <p className="text-4xl sm:text-6xl uppercase h-full
            font-press-start-2p flex items-end">
                <span> {label} </span>
            </p>
        </div>

        <div className="flex justify-center">
            <img src={iconsMapper[label === 'draw' ? 'tie' : label]}
                className="w-35 h-35"
                alt="icon" />
        </div>
        {refresh && <div className="py-1 flex justify-center bg-neutral-300/80">
            <button className="btn"
                onClick={refresh}>
                <span className="font-bold"> Play again </span>
                <Play size={18} />

            </button>
        </div>}

    </div>
}