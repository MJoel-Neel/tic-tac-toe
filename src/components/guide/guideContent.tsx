import BoardSize3 from "./part/boardSize3";
import BoardSize4 from "./part/boardSize4";
import BoardSize5 from "./part/boardSize5";
import Faq from "./part/faq";
import GameState from "./part/gameState";
import GameTerms from "./part/gameTerms";

interface GuideContentProps {
    tab: string;
}

export default function GuideContent (
    {tab} : GuideContentProps
) {
    return <div>
       {tab.includes('boardsize3') &&
       <div className="mt-10">
         <BoardSize3 />
       </div>
       }

       {tab.includes('boardsize4') &&
         <div className="mt-10">
         <BoardSize4 />
       </div>}

      {tab.includes('boardsize5') &&
       <div className="mt-10">
         <BoardSize5 />
       </div>}
        
        {tab.includes('terms') && 
        <div className="mt-10">
            <GameTerms />
        </div>}

       {tab.includes('states') && 
       <div className="mt-10">
            <GameState />
        </div>}

        {tab.includes('faq') && 
        <div className="mt-10">
            <Faq />
        </div>}
    </div>
}