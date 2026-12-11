import MiniCube from "./miniCube";

export default function BoardSize3() {
    return <div id="boardsize3">
        <div className="mb-5">
            <p className="font-bold text-lg mb-1">
                📖 What is Tic Tac Toe?
            </p>
            <p>
                Tic Tac Toe is a simple 2-player game played on a 3x3 grid. Players take turns marking X or O in empty squares. The first to get 3 in a row wins!
            </p>
        </div>

        <div >
            <p className="font-bold text-sm mb-2">
                🎯 How to Play
            </p>

            <div className="pl-3 mb-3">
                <p className="text-warning font-bold">Setup</p>
                <p><span className="font-bold">2 players:</span> Player 1 = ❌,  Player 2 = ⭕</p>
                <p> <span className="font-bold">Grid: </span> 3 rows × 3 columns = 9 squares</p>
                <p><span className="font-bold"> Starter:</span> X always goes first by default</p>
                <p><span className="font-bold"> Goal:</span> Get 3 in a row</p>
            </div>

            <div className="pl-3">
                <p className="text-warning font-bold">Rules</p>
                <div className="ml-7 mt-2 w-fit">
                    <ul className="list-decimal grid gap-2">
                        <li>Take turns placing your symbol in an empty square</li>

                        <li>Win by getting 3 of your symbols in a line:
                            <ul className="list-disc ml-3">
                                <li>Horizontal (across)</li>

                                <li>Vertical (up/down)</li>

                                <li> Diagonal (corner to corner)</li>
                            </ul>
                        </li>



                        <li>Draw if all 9 squares fill up with no winner</li>
                    </ul>
                </div>

            </div>

            <div className="mt-5">
                <p className="font-bold mb-2">🏆 Winning Combinations</p>
                There are 8 ways to win:
                <div className="mt-2 rounded-lg p-3 bg-base-200
                gap-3 flex flex-wrap justify-evenly">
                    <MiniCube boardsize={9} x={[1,2,3]}/>
                    <MiniCube boardsize={9} o={[4, 5, 6]}/>
                    <MiniCube boardsize={9} x={[7, 8, 9]}/>
                    <MiniCube boardsize={9} o={[1,4, 7]}/>
                    <MiniCube boardsize={9} x={[2, 5, 8]}/>
                    <MiniCube boardsize={9} o={[3, 6, 9]}/>
                    <MiniCube boardsize={9} x={[1, 5, 9]}/>
                    <MiniCube boardsize={9} o={[3, 5, 7]}/>
                </div>
            </div>

            <div className="mt-5">
                <p className="font-bold mb-2">🧠 Basic Strategies</p>
                <ul className="list-disc ml-10">
                    <li>
                        Take the center - It's the most valuable square (4 ways to win)</li>
                    <li>
                        Take corners - Better than edges (3 ways to win vs 2)
                    </li>
                    <li>
                        Block opponent - If they have 2 in a row, block the 3rd
                    </li>
                </ul>

                <p className="font-bold mb-2 mt-5">
                    Common Mistakes
                </p>
               <ul className="ml-5">
                <li> ❌ Playing edges first (only 2 ways to win)</li>
                <li>❌ Not blocking opponent's threats</li>
                <li>❌ Missing your own winning move</li>
               </ul>
            </div>

        </div>


    </div>
}