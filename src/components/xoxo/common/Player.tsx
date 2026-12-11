import { SendHorizontal, User } from "lucide-react";
import { useOpponent, usePlayer, useRefresh, useSetOpponent, useSetPlayer } from "../../../store/xoxo/xoxo.store.selector";
import { useEffect, useRef, useState } from "react";
import type { Prefix } from "../../../store/xoxo/xoxo.store";

interface PlayerProps {
    label: 'opponent' | 'player';

}

export function Player({ label, }: PlayerProps) {
    //STORE
    const player = label === 'opponent' ? useOpponent() : usePlayer()
    const setPlayer = useSetPlayer()
    const setOpponent = useSetOpponent()
    const refresh = useRefresh()

    //LOCAL STATES
    const [isLoading, setIsloading] = useState<boolean>(false)

    //REF
    const inputRef = useRef<HTMLInputElement>(null)
    const selectRef = useRef<HTMLSelectElement>(null)

    //VARIABLES
    let isScreenView = true

    //EFFECT
    useEffect(() => {
        isScreenView = true;
        return () => {isScreenView = false}
    }, [])

    //FUNCTION
    const HandlePseudoChange = async () => {
        const pseudo = inputRef.current?.value.toLowerCase().trim().replace(/\s{2,}/g, ' ').slice(0, 15)
        if (!pseudo) return;
        const rgx = /^[a-zA-Z][\déèàça-zA-Z×\s'-]+$/.test(pseudo)
        if (!rgx) return;
        setIsloading(true)
        await new Promise((resolve) => setTimeout(resolve, 300))
        if(!isScreenView) return;
        switch (label) {
            case 'opponent':
                setOpponent({ name: pseudo })
                inputRef.current ? inputRef.current.value = '' : '';
                break;
            case 'player':
                setPlayer({ name: pseudo })
                inputRef.current ? inputRef.current.value = '' : '';
                break;
        }
        setIsloading(false)
        refresh()

    }
    const handleprefixChange = () => {
        const prefix = selectRef.current?.value
        if (!prefix) return;
        switch (label) {
            case 'opponent':
                setOpponent({ prefix: prefix as Prefix })
                setPlayer({ prefix: prefix === 'X' ? 'O' : 'X' })
                break;
            case 'player':
                setPlayer({ prefix: prefix as Prefix })
                setOpponent({ prefix: prefix === 'X' ? 'O' : 'X'})
                break;
        }
        refresh()
  
    }

    return (<div className="bg-base-100 p-2 rounded text-sm">
        <div className="flex gap-1 font-semibold 
                    mb-3 items-center ">
            <User size={18} />
            <p className="capitalize">{label}: </p>
            <p className="capitalize text-neutral-400 text-xs"> #{player.name} </p>
        </div>

        <div className="w-9/10">
            <div className="grid gap-2 grid-cols-[9fr_1fr] bg-base-300 p-2 ">
                <input ref={inputRef} type="text" placeholder="Here your pseudo"
                    maxLength={15} className="input h-7 file-input-ghost" />
                <button className={`btn h-7 btn-${isLoading ? 'disabled' : 'primary'}`}
                    onClick={HandlePseudoChange}>
                    {isLoading ?
                        <span className="loading loading-spinner loading-sm"></span>
                        :
                        <SendHorizontal size={18} />}
                </button>
            </div>
            <p className="pl-3 text-[10px] font-bold text-primary mb-3 mt-2">Max length 15</p>


            <div className="flex gap-5 items-center pl-3">
                <label htmlFor="prefix" className="font-semibold text-xs">Pick a prefix</label>
                <select value={player.prefix?.toString()}
                    ref={selectRef} id="prefix"
                    onChange={handleprefixChange} 
                    className="w-fit select select-primary h-7 border-2">
                    <option value='X'>X</option>
                    <option value='O'>O</option>
                </select>
            </div>
        </div>
    </div>
    )

}