import { BadgeQuestionMark, Cog, Grid2X2, Palette, PanelRightClose, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useBoardSize, useComputer, useInitScore, useRefresh, useReset, useSetBoardSize, useSetComputer, useSetTheme, useTheme } from "../../store/xoxo/xoxo.store.selector";
import { Player } from "./common/Player";
import type { Level, Theme } from "../../store/xoxo/xoxo.store";
import { Link } from "react-router";
import Sponge from "./common/sponge";
import { AnimatePresence, motion, cubicBezier } from "motion/react";

export default function Setting() {
    //LOCAL STORES
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [isComputer, setIsComputer] = useState<boolean>(true)


    //STORE
    const theme = useTheme()
    const setTheme = useSetTheme()
    const boardsize = useBoardSize()
    const setBoardSize = useSetBoardSize()
    const setComputer = useSetComputer()
    const { level } = useComputer()
    const refresh = useRefresh()
    const reset = useReset()
    const initScore = useInitScore()

    //EFFECT
    useEffect(() => {
        if (isComputer) setComputer({ state: 'on' })
        if (!isComputer) setComputer({ state: 'off' })
    }, [isComputer])

    
    useEffect(() => {
        const root = window;
        if (!root) return;
        const handleResize = () => {
            const width = window.innerWidth;
            if (width >= 1100) {
                setIsOpen(true)
                return;
            };
            setIsOpen(false)
        }
        root.addEventListener('resize', handleResize)
        return () => root.removeEventListener('resize', handleResize)
    }, [])


    const handleOpen = () => {
        setIsOpen(!isOpen)
    }
    const toggleIsComputer = () => {
        setIsComputer(!isComputer)
    }
    const handleTheme = (theme: string) => {
        const cleanedTheme = theme as Theme || 'light'
        setTheme(cleanedTheme)
    }
    const handleBoardSize = (boardSize: string) => {
        const cleanedBoardSize = Math.floor(Math.sqrt(parseInt(boardSize, 10))) ** 2
        setBoardSize(cleanedBoardSize || 9)
        initScore()
    }
    const handleLevel = (level: string) => {
        const cleanedLevel = level as Level || 'easy'
        setComputer({ level: cleanedLevel })
        initScore()
    }



    return <div className="relative flex items-start
    gap-2 w-full">
        <AnimatePresence>
        {isOpen &&  <motion.div
        key="game-settings-panel"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{
            delay: 0.1,
            duration: 0.2,
            ease: cubicBezier(.17,.67,.58,.62)}}
        className="bg-base-300 w-fit rounded-lg min-w-70
        p-3 pb-5 short:max-h-[calc(100dvh-200px)] short:overflow-auto">
            {/* head */}
            <div className="grid gap-1">
                <p className="items-center flex gap-1
        font-extrabold">
                    <Cog size={18} />
                    Setting
                </p>
                <p className="text-neutral-400 text-xs">
                    Define your game preferences here !
                </p>
            </div>


            {/*Personnal infos*/}
            <div className="mt-7">
                <p className="text-neutral-500 mb-2 font-semibold">
                    Personnal infos
                </p>
                <div className="grid gap-5 pl-3">
                    <Player label="player" />
                    {isComputer ? '' : <Player label="opponent" />}
                </div>

                <div className="mt-3 pl-3 flex gap-2 items-center font-bold">
                    <input type="checkbox" onChange={toggleIsComputer}
                        id="computer" className="toggle toggle-primary h-7" />
                    <label htmlFor="computer" className={`${isComputer ? '' : 'text-neutral-500'}`}>
                        I am not alone
                    </label>
                </div>
            </div>


            {/*Preferences*/}
            <div className="mt-7">
                <p className="text-neutral-500 mb-2 font-semibold">
                    Preferences
                </p>

                <div className="grid gap-2">
                    {/*Theme*/}
                    <div className="grid grid-cols-[6fr_4fr]  gap-3 px-3 py-2 w-full bg-base-100 ">
                        <div className="flex gap-1 items-center font-bold text-xs">
                            <Palette size={18} />
                            <p>Theme</p>
                        </div>

                        <div>
                            <select defaultValue={theme || 'Pick a Theme'}
                                onChange={(e) => handleTheme(e.target.value)}
                                className="select select-primary w-fit h-7">
                                <option disabled={true}>Pick a Theme</option>
                                <option value='dark'>Dark</option>
                                <option value='light'>Light</option>
                            </select>
                        </div>
                    </div>

                    {/*boardSize*/}
                    <div className="grid grid-cols-[6fr_4fr]  gap-3 px-3 py-2 w-full bg-base-100 ">
                        <div className="flex gap-1 items-center font-bold text-xs">
                            <Grid2X2 size={18} />
                            <p>board Size</p>
                        </div>

                        <div>
                            <select defaultValue={boardsize || 'Pick a boardSize'}
                                onChange={(e) => handleBoardSize(e.target.value)}
                                className="select select-primary w-fit h-7">
                                <option disabled={true}>Pick a boardSize</option>
                                <option value={9}>3 x 3</option>
                                <option value={16}>4 x 4</option>
                                <option value={25}>5 x 5</option>
                            </select>
                        </div>
                    </div>

                    {/*Level*/}

                    <div className="grid grid-cols-[6fr_4fr]  gap-3 px-3 py-2 w-full bg-base-100 ">
                        <div className="flex gap-1 items-center font-bold text-xs">
                            <Grid2X2 size={18} />
                            <p>Level</p>
                        </div>

                        <div>
                            <select defaultValue={level || 'Pick a level'}
                                onChange={(e) => handleLevel(e.target.value)}
                                className="select select-primary w-fit h-7">
                                <option disabled={true}>Pick a level</option>
                                <option value='easy'>Easy</option>
                                <option value='medium'>Medium</option>
                                <option value='high'>High</option>
                            </select>
                        </div>
                    </div>
                </div>

            </div>



        </motion.div>
        }
        </AnimatePresence>


        <div className="grid gap-3 justify-items-center">
            {/* close and open */}
            <div className="cursor-pointer"
                title="Open/Close setting"
                onClick={handleOpen}>
                <PanelRightClose size={20} className="text-neutral-content/70" />
            </div>

            {/* Reset */}
            <div className="cursor-pointer"
                title="Reset"
                onClick={reset}>
                <Sponge className="fill-neutral-content/90" />
            </div>

            {/*GUIDE*/}
            <Link to='/guide#boardsize3'
                title="guide"
                className="text-neutral-content/70">
                <BadgeQuestionMark size={20} />
            </Link>


            {/* Refresh */}
            <div className="cursor-pointer"
                title="restart"
                onClick={refresh}>
                <RotateCcw size={20} className="text-neutral-content/70" />
            </div>

        </div>





    </div>
}