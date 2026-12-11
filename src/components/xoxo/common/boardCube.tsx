import { useEffect,  useState } from "react"
import type { Prefix } from "../../../store/xoxo/xoxo.store"
import { motion } from "motion/react"


interface BoardCubeProps {
    index: number,
    onCubeClick: (index: number) => void,
    value: Prefix
}


export default function BoardCube({ index, onCubeClick, value }: BoardCubeProps) {
    //LOCAL STATE
    const [disabled, setDisabled] = useState<boolean>(false)
    //S

    //EFFECT
    useEffect(() => {
        if (!value) {
            setDisabled(false)
            return;
        };
        setDisabled(true)
    }, [value])

    return <motion.div
    initial={{opacity:0, scale:0.5}}
    animate={{opacity:1, scale:1}}
    transition={{duration: 0.3}}
    className={`btn min-w-13 min-h-13
        sm:min-w-17 sm:min-h-17  lg:min-w-20 lg:min-h-20 
        aspect-square  rounded ${disabled ? 'btn-disabled' : 'bg-stone-400'}
    flex items-center justify-center cursor-pointer font-semibold 
    text-3xl md:text-5xl`}
        onClick={() => onCubeClick(index)}>
        {value ?? ''}
    </motion.div>

}