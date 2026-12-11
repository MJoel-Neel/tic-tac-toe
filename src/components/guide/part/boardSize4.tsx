import MiniCube from "./miniCube";

export default function BoardSize4() {
    return <div id="boardsize4">
        <div className="mb-5">
            <p className="font-bold text-lg mb-1">
                📖 What is 4×4 Tic Tac Toe?
            </p>
            <p>
                4×4 Tic Tac Toe is a bigger version of the classic game. Instead of 3×3,
                 it uses a 4×4 grid (16 squares). The goal is to get 4 in a row instead of 3.
            </p>
        </div>

        <div >
            <p className="font-bold text-sm mb-2">
                🎯 How to Play
            </p>

            <div className="pl-3 mb-3">
                <p className="text-warning font-bold">Setup</p>
                <p><span className="font-bold">2 players:</span> Player 1 = ❌,  Player 2 = ⭕</p>
                <p> <span className="font-bold">Grid: </span> 4 rows × 4 columns = 16 squares</p>
                <p><span className="font-bold"> Starter:</span> X always goes first by default</p>
                <p><span className="font-bold"> Goal:</span> Get 4 in a row (instead of 3)</p>
            </div>

            <div className="pl-3">
                <p className="text-warning font-bold">Rules</p>
                <div className="ml-7 mt-2 w-fit">
                    <ul className="list-decimal grid gap-2">
                        <li>Take turns placing your symbol in an empty square</li>

                        <li>Win by getting 4 of your symbols in a line:
                            <ul className="list-disc ml-3">
                                <li>Horizontal (across)</li>

                                <li>Vertical (up/down)</li>

                                <li> Diagonal (corner to corner)</li>
                            </ul>
                        </li>

                        <li>Draw if all 16 squares fill up with no winner</li>
                    </ul>
                </div>

            </div>

            <div className="mt-5">
                <p className="font-bold mb-2">🏆 Winning Combinations</p>
                There are 10 ways to win:
                <div className="mt-2 rounded-lg p-3 bg-base-200
                gap-3 flex flex-wrap justify-evenly">
                    <MiniCube boardsize={16} x={[1, 2, 3, 4]} />
                    <MiniCube boardsize={16} o={[5, 6, 7, 8]} />
                    <MiniCube boardsize={16} x={[9, 10, 11, 12]} />
                    <MiniCube boardsize={16} o={[13, 14, 15, 16]} />
                    <MiniCube boardsize={16} x={[1, 5, 9, 13]} />
                    <MiniCube boardsize={16} o={[2, 6, 10, 14]} />
                    <MiniCube boardsize={16} x={[3, 7, 11, 15]} />
                    <MiniCube boardsize={16} o={[4, 8, 12, 16]} />
                    <MiniCube boardsize={16} x={[1, 6, 11, 16]} />
                    <MiniCube boardsize={16} o={[4, 7, 10, 13]} />
                </div>
            </div>

            <div className="mt-5">
                <p className="font-bold mb-2">🧠 Basic Strategies</p>
                <ul className="list-disc ml-10">
                    <li>Control center - The center 4 squares are most valuable</li>
                    <li>
                        Threats: Watch for 3 in a row and block the 4th
                    </li>
                    <li>
                        Multiple threats: Create two different winning lines at once
                    </li>
                    <li>Block opponent: Always watch their threats</li>
                </ul>
            </div>

        </div>


    </div>
}