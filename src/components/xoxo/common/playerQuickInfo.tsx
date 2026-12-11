import type { Player } from "../../../store/xoxo/xoxo.store"
import { BookmarkX, User, Trophy } from 'lucide-react'
import { useComputer, useScore } from "../../../store/xoxo/xoxo.store.selector"

interface PlayerQuickInfoProps {
    PlayerInfo: Player,
    className? : string
}

export default function PlayerQuickInfo({ PlayerInfo, className }: PlayerQuickInfoProps) {
    const { name, label, prefix } = PlayerInfo
    const {state} = useComputer()
    const {player, opponent, computer, Cplayer} = useScore()
    const color = label === 'opponent' ? 'text-error/80' : 'text-info/80'
    let score : number = 0
    switch (state) {
        case 'on':
            score = label === 'player'? Cplayer : computer
            break; 
        case 'off':
            score = label === 'player'? player : opponent
            break; 
    }
    const cleanedName = state === 'off' ? name : label === 'opponent' ? 'Computer' : name

    return <div className={`grid gap-0.5 p-2 w-70 rounded bg-base-200 ${className ?? 'text-xs'}`}>
        {/*Pseudo*/}
        <div className="grid grid-cols-2 gap-3">
            <div className={`flex font-semibold italic
             items-center gap-1 ${color}`}>
                <User size={15} />
                <p className="capitalize">{label} :</p>
            </div>
            <p className="font-bold text-neutral-700 "> {cleanedName} </p>
        </div>

        {/* Prefix */}
        <div className="grid grid-cols-2 gap-3">
            <div className={`flex font-semibold italic
             items-center gap-1 ${color}`}>
                <BookmarkX size={15} />
                <p className="capitalize"> prefix :</p>
            </div>
            <p className="font-bold text-neutral-700 "> {prefix} </p>
        </div>

        {/* score */}
        <div className="grid grid-cols-2 gap-3">
            <div className={`flex font-semibold italic
             items-center gap-1 ${color}`}>
                <Trophy size={15} />
                <p className="capitalize"> Score :</p>
            </div>
            <p className="font-bold  capitalize flex items-center gap-1"> 
                <span>{score} </span>
                <span className="text-xs">{score > 0 && '⭐'} </span>
            </p>
        </div>


    </div>
}