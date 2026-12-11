import { BadgeQuestionMark, SunMoon } from "lucide-react";
import { Link } from "react-router";
import { useSetTheme, useTheme } from "../../store/xoxo/xoxo.store.selector";
import { useEffect } from "react";

export default function Header() {
    //LOCALE STATE
    const theme = useTheme()
    const setTheme = useSetTheme()

    //EFFECT
    useEffect(() => {
        const html = document.documentElement
        if(!html) return
        html.dataset.theme = theme === 'light' ? 'wireframe' : 'halloween'
    }, [theme])

    //FUNCTION
    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme)
    }
  

    return <div className="font-inter flex justify-around items-center">
        <Link to='/'
            className="capitalize 
        text- font-extrabold 
        flex gap-2 items-center">
            <img src="/favicon.svg"
                className="w-5 h-5" alt="" />

            <p className="text-lg">TicTacToe</p>
        </Link>


        <div className="flex gap-3 items-center">
            <div className="btn btn-circle btn-ghost"
                onClick={toggleTheme}>
                <SunMoon size={23} />
            </div>

            <Link to='/guide#boardsize3'
                className="btn btn-circle btn-link">
                <BadgeQuestionMark size={23} />
            </Link>
        </div>
    </div>
}