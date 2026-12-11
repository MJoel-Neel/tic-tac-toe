import MiniCube from "./miniCube";

export default function BoardSize5() {
    return <div id="boardsize5">
        <div className="mb-5">
            <p className="font-bold text-lg mb-1">
                📖 What is 5×5 Tic Tac Toe?
            </p>
            <p>
                5×5 Tic Tac Toe is an expanded version played on a 5×5 grid (25 squares).
                The goal is to get 5 in a row instead of 3 or 4.            </p>
        </div>

        <div >
            <p className="font-bold text-sm mb-2">
                🎯 How to Play
            </p>

            <div className="pl-3 mb-3">
                <p className="text-warning font-bold">Setup</p>
                <p><span className="font-bold">2 players:</span> Player 1 = ❌,  Player 2 = ⭕</p>
                <p> <span className="font-bold">Grid: </span> 5 rows × 5 columns = 25 squares</p>
                <p><span className="font-bold"> Starter:</span> X always goes first by default</p>
                <p><span className="font-bold"> Goal:</span> Get 5 in a row (horizontal, vertical, or diagonal)</p>
            </div>

            <div className="pl-3">
                <p className="text-warning font-bold">Rules</p>
                <div className="ml-7 mt-2 w-fit">
                    <ul className="list-decimal grid gap-2">
                        <li>Take turns placing your symbol in an empty square</li>
                        <li>Win by getting 5 of your symbols in a line</li>
                        <li>Draw if all 25 squares fill up with no winner</li>
                    </ul>
                </div>

            </div>

            <div className="mt-5">
                <p className="font-bold mb-2">🏆 Winning Combinations</p>
                There are 12 ways to win:
                <div className="mt-2 rounded-lg p-3 bg-base-200
                gap-3 flex flex-wrap justify-evenly">
                    <MiniCube boardsize={25} x={[1, 2, 3, 4, 5]} />
                    <MiniCube boardsize={25} o={[6, 7, 8, 9, 10]} />
                    <MiniCube boardsize={25} x={[11, 12, 13, 14, 15]} />
                    <MiniCube boardsize={25} o={[16, 17, 18, 19, 20]} />
                    <MiniCube boardsize={25} x={[21, 22, 23, 24, 25]} />
                    <MiniCube boardsize={25} o={[1, 6, 11, 16, 21]} />
                    <MiniCube boardsize={25} x={[2, 7, 12, 17, 22]} />
                    <MiniCube boardsize={25} o={[3, 8, 13, 18, 23]} />
                    <MiniCube boardsize={25} x={[4, 9, 14, 19, 24]} />
                    <MiniCube boardsize={25} o={[5, 10, 15, 20, 25]} />
                    <MiniCube boardsize={25} x={[1, 7, 13, 19, 25]} />
                    <MiniCube boardsize={25} o={[5, 9, 13, 17, 21]} />
                </div>
            </div>

            <div className="mt-5">
                <p className="font-bold mb-2">🧠 Basic Strategies</p>
                <ul className="list-disc ml-10">
                    <li>
                        Control center: Center 3×3 area (9 squares) is most valuable
                    </li>
                    <li>
                        Build lines: Get 4 in a row, complete the 5th
                    </li>
                    <li>
                        Block: Always watch opponent's 4-in-a-row threats
                    </li>
                    <li>
                        Create forks: Two threats = opponent can only block one
                    </li>
                </ul>


            </div>

        </div>


    </div>
}