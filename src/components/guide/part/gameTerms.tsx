export default function GameTerms() {
    return <div id="terms">
        <div>
            <p className="text-lg font-bold mb-2">🔢 Game Terms</p>
        </div>

        <div className="overflow-x-auto">
            <table className="table">
                {/* head */}
                <thead>
                    <tr>
                        <th></th>
                        <th>Term</th>
                        <th>Meaning</th>
                    </tr>
                </thead>
                <tbody>
                    {/* row 1 */}
                    <tr>
                        <th>1</th>
                        <td>Turn</td>
                        <td>Whose turn it is (X or O)</td>
                    </tr>
                    {/* row 2 */}
                    <tr className="hover:bg-base-300">
                        <th>2</th>
                        <td>Move</td>
                        <td>Placing your symbol on a square</td>
                    </tr>
                    {/* row 3 */}
                    <tr>
                        <th>3</th>
                        <td> Draw/Tie</td>
                        <td>No empty squares, no winner</td>
                    </tr>

                    {/* row 4 */}
                    <tr className="hover:bg-base-300">
                        <th>4</th>
                        <td>Win</td>
                        <td>Win	3 in a row</td>
                    </tr>

                    {/* row 5 */}
                    <tr>
                        <th>4</th>
                        <td>Block</td>
                        <td>Stopping opponent from winning</td>
                    </tr>

                    {/* row 6 */}
                    <tr className="hover:bg-base-300">
                        <th>5</th>
                        <td>Fork</td>
                        <td>Creating two threats at once</td>
                    </tr>
                </tbody>
            </table>
        </div>


    </div>
}