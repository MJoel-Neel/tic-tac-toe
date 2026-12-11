export default function Faq() {
    return <div id="faq">
        <div className="mb-5">
            <p className="font-bold text-lg">❓ FAQs</p>
        </div>

        <div className="grid gap-2">
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" defaultChecked />
                <div className="collapse-title font-semibold">Who goes first?</div>
                <div className="collapse-content text-sm">X always goes first by default</div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">Can I play alone?</div>
                <div className="collapse-content text-sm">Yes! Play against computer</div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">What if all squares are filled?</div>
                <div className="collapse-content text-sm">It's a draw - no one wins</div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">Can I play in the same square twice?</div>
                <div className="collapse-content text-sm">No, once placed it's permanent</div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">Is there a perfect strategy?</div>
                <div className="collapse-content text-sm">Yes! With perfect play, game always ends in a draw</div>
            </div>

            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">
                    Can the first player force a win?
                </div>
                <div className="collapse-content text-sm">
                    With perfect play, game should still be a draw
                </div>
            </div>

            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
    <input type="radio" name="my-accordion-2" />
    <div className="collapse-title font-semibold">What's the difference between 3×3, 4×4, and 5×5?</div>
    <div className="collapse-content text-sm">3×3 = 9 squares, 3 in a row to win, easiest. 4×4 = 16 squares, 4 in a row, medium difficulty. 5×5 = 25 squares, 5 in a row, hardest and most strategic</div>
</div>

<div className="collapse collapse-arrow bg-base-100 border border-base-300">
    <input type="radio" name="my-accordion-2" />
    <div className="collapse-title font-semibold">Which grid should I start with?</div>
    <div className="collapse-content text-sm">Start with 3×3. It's the simplest and great for learning the basics. Move to 4×4 and 5×5 when you want more challenge</div>
</div>

<div className="collapse collapse-arrow bg-base-100 border border-base-300">
    <input type="radio" name="my-accordion-2" />
    <div className="collapse-title font-semibold">What's the most important square?</div>
    <div className="collapse-content text-sm">3×3 = the center. 4×4 = the 4 center squares. 5×5 = the 3×3 center area (9 squares). Control the center in any grid!</div>
</div>

<div className="collapse collapse-arrow bg-base-100 border border-base-300">
    <input type="radio" name="my-accordion-2" />
    <div className="collapse-title font-semibold">How long does a game take?</div>
    <div className="collapse-content text-sm">3×3 ≈ 30 seconds. 4×4 ≈ 2 minutes. 5×5 ≈ 5 minutes. Depends on how fast you and your opponent play</div>
</div>

<div className="collapse collapse-arrow bg-base-100 border border-base-300">
    <input type="radio" name="my-accordion-2" />
    <div className="collapse-title font-semibold">What's a fork in Tic Tac Toe?</div>
    <div className="collapse-content text-sm">A fork is creating two threats at once. Your opponent can only block one, so you'll win with the other. A powerful strategy for all grid sizes!</div>
</div>
        </div>
    </div>
}