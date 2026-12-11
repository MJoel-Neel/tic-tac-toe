export default function GameState() {
    return <div id="states">
        <div>
            <p className="font-bold text-lg mb-3">
                📊 Game States
            </p>

            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    <tbody>
                        {/* row 1 */}
                        <tr>
                            <td>Playing</td>
                            <td>Game continues</td>
                        </tr>
                        {/* row 2 */}
                        <tr>
                            <td>Win</td>
                            <td>🎉 Winner!</td>
                        </tr>
                        {/* row 3 */}
                        <tr>
                            <td>Draw</td>
                            <td>🤝 Tie game</td>
                        </tr>
                        {/* row 4 */}
                        <tr>
                            <td>Lost</td>
                            <td>💔 No winner</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
}