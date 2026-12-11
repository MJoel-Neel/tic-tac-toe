import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router"
import GuideContent from "../components/guide/guideContent"
import GuideSidebar from "../components/guide/guideSidebar"

type ValidHash = 'boardsize3' | 'boardsize4' | 'boardsize5' |
    'terms' | 'states' | 'faq';

export const validHash: ValidHash[] = [
    'boardsize3', 'boardsize4', 'boardsize5',
    'terms', 'states', 'faq'
]

export default function Guide() {
    const { hash, pathname } = useLocation()
    const navigate = useNavigate()
    const [tab, setTab] = useState<string>('')


    //EFFECT
    useEffect(() => {
        if (pathname !== '/guide') return;
        const cleanedHash: any = hash.replace(/#/, '')
        if (!validHash.includes(cleanedHash)) {
            navigate('/guide#boardsize3', { replace: true })
        };
        setTab(cleanedHash)
    }, [hash, pathname])



    return <div className="font-inter grid grid-cols-[1fr_9fr]
    mt-5 gap-10 relative">

        <div className="relative">
            <GuideSidebar tab={tab} />
        </div>

        <div>
            <GuideContent tab={tab} />
        </div>

    </div>
}