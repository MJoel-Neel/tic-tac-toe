import { Grid3x3, Signpost } from "lucide-react";
import { useNavigate } from "react-router";
import { validHash } from "../../pages/guide";
import { useEffect, useState } from "react";
import { motion, cubicBezier, AnimatePresence } from "motion/react";

interface GuideSidebarProps {
    tab: string;
}
export default function GuideSidebar(
    { tab }: GuideSidebarProps
) {
    //REACT ROUTER
    const navigate = useNavigate()

    //LOCAL STATE
    const [isOpen, setIsOpen] = useState<boolean>(true)

    //EFFECT
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth
            if (width >= 1025) {
                setIsOpen(true)
                return;
            }
            setIsOpen(false)
        }


        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])


    //FUNCTION
    const redirect = (tab: any) => {
        if (!validHash.includes(tab)) return;
        navigate(`/guide#${tab}`)
    }


    return <div className={`flex gap-2 fixed
        lg:relative
     overflow-auto z-30
    ${isOpen ? "h-dvh w-screen lg:w-full backdrop-blur lg:backdrop-blur-none" : ''}`}>
        <AnimatePresence>
            {isOpen && <motion.div
                key="game-settings-panel"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{
                    delay: 0.1,
                    duration: 0.2,
                    ease: cubicBezier(.17, .67, .58, .62)
                }} className="rounded-lg  p-2 
    bg-base-300 pb-5 relative h-8/10 w-full max-w-70">

                <div className="mb-5 pb-2 flex gap-5 p-2
        items-center border-b border-base-content/20 text-base-content/70">
                    <span className="font-semibold capitalize">Quick Guide</span>
                    <Signpost size={20} />
                </div>

                {/*BOARDSIZE*/}
                <div>
                    <div>
                        <p className="capitalize 
                text-base-content/60 mb-2 flex gap-1 items-center">
                            <Grid3x3 size={18} />
                            <span> Board size</span>
                        </p>
                    </div>
                    <div className="pl-2">
                        <ul className="menu bg-base-100 rounded-box w-56">
                            <li className={`${tab === 'boardsize3' ? 'text-warning' : ''}`}
                                onClick={() => redirect('boardsize3')}>
                                <a>3 x 3</a>
                            </li>
                            <li className={`${tab === 'boardsize4' ? 'text-warning' : ''}`}
                                onClick={() => redirect('boardsize4')}>
                                <a>4 x 4</a>
                            </li>
                            <li className={`${tab === 'boardsize5' ? 'text-warning' : ''}`}
                                onClick={() => redirect('boardsize5')}>
                                <a>5 x 5</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-5 grid gap-3 mx-auto">
                    {/*GAMETERMS*/}
                    <div className="p-1 w-/ bg-base-100 rounded-sm 
            transition duration-200 ease-out
        cursor-pointer "
                        onClick={() => redirect('terms')}>
                        <span className={`hover:bg-base-content/10 p-2 py-1 block rounded
                    ${tab === 'terms' ? 'text-warning' : ''} `}>Game Terms</span>
                    </div>

                    {/*GAMESTATES*/}
                    <div className="p-1 w-/ bg-base-100 rounded-sm 
            transition duration-200 ease-out
        cursor-pointer "
                        onClick={() => redirect('states')}>
                        <span className={`hover:bg-base-content/10 p-2 py-1 block rounded
                    ${tab === 'states' ? 'text-warning' : ''} `}>Game States</span>
                    </div>

                    {/*FAQs*/}
                    <div className="p-1 w-/ bg-base-100 rounded-sm 
            transition duration-200 ease-out
        cursor-pointer"
                        onClick={() => redirect('faq')}>
                        <span className={`hover:bg-base-content/10 p-2 py-1 block rounded
                    ${tab === 'faq' ? 'text-warning' : ''} `}>FAQs</span>
                    </div>
                </div>

            </motion.div>
            }
        </AnimatePresence>

        <div className="lg:hidden">
            <Signpost size={20}
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer" />
        </div>
    </div>
}