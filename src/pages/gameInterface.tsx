import Setting from "../components/xoxo/setting"
import GameBoard from "../components/xoxo/gameBoard"
import GameInfo from "../components/xoxo/gameInfo"
import TurnOf from "../components/xoxo/common/tunrOf"
import Report from "../components/xoxo/report"
import { useComputer, useIsTie, useIsWinner, usePlayer, useRefresh, useScore, useSetScore } from "../store/xoxo/xoxo.store.selector"
import { useEffect } from "react"

export default function GameInterface() {
    //STORE
    const { status, winner } = useIsWinner()
    const isTie = useIsTie()
    const player = usePlayer()
    const setScore = useSetScore()
    const score = useScore()


    //VARIABLES
    const prefix = isTie ? 'tie' : winner ? winner.prefix : null;
    const isComputer = useComputer().state === 'on' ? true : false
    const won = winner && winner?.prefix === player.prefix ? true :
        !isComputer ? true : false;

    //EFFECT
    useEffect(() => {
        if (!winner) return;
        switch (winner.label) {
            case 'player':
                const plScore = isComputer ? { Cplayer: score.Cplayer += 1} :  { player: score.player += 1}
                setScore(plScore);
                break;
            case 'opponent':
                const opScore = isComputer ? { computer: score.computer += 1} :  { opponent: score.opponent += 1}
                setScore(opScore)
                break;
        }

    }, [winner])


    const restart = useRefresh()

    return <div className="w-19/20 mx-auto grid
    grid-cols-1 lg:grid-cols-[2fr_8fr] relative h-fit">
        <div className="absolute z-20 inset-y-0 left-0 max-w-100
        lg:relative h-fit ">
            <Setting />
        </div>

        <div className="ml-10 ">
            <div>
                <GameInfo />
            </div>

            <div className="mt-20">
                {(status || isTie) ?
                    <Report
                        className="pt-5 rounded-lg mt-10 bg-base-300"
                        prefix={prefix}
                        computer={isComputer}
                        won={won} refresh={restart} />


                    :
                    <div className="">
                        <div className="mt-5 md:mt-15">
                            <TurnOf />
                        </div>

                        <div className="bg-base-200  p-5 rounded-lg">
                            <GameBoard />
                        </div>
                    </div>

                }

            </div>





        </div>

    </div>
}