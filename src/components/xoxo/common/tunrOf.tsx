import { useIsWinner, useTurnOf } from "../../../store/xoxo/xoxo.store.selector";

export default function TurnOf() {
    const {prefix, name} = useTurnOf()
    const {status, winner} = useIsWinner()

    const cleanedPrefix = prefix === 'O' ? '🅾️' : '🇽'
    const message = status ?  'We have a winner ' : "it's the turn of"
    const cleanedName = status ? winner?.name : name
    if (!prefix) return;
    return <div className="w-9/10 mx-auto m-1 flex justify-center text-sm">
        <div className="flex gap-3 items-center
        w-fit font-semibold">
            <p >
                {message }
            </p>
            <span className="text-lg"> {cleanedPrefix} </span>
            <p className="text-neutral-400">  (#{cleanedName}) </p>
        </div>
    </div>
}