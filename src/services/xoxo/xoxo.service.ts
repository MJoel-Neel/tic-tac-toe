import type { BoardMap, Prefix } from "../../store/xoxo/xoxo.store"

export class XOXO {
    private boardMap: BoardMap
    private rangeMapper: Map<number, number[]>
    public size: number
    private rangeLength: number

    constructor(boardMap: BoardMap) {
        this.boardMap = boardMap
        this.size = Math.floor(Math.sqrt(this.boardMap.size)) ** 2
        this.rangeMapper = new Map()
        this.rangeLength = Math.sqrt(this.size)
        switch (this.size) {
            case 9:
                this.rangeMapper.set(1, [1, 4, 7])
                this.rangeMapper.set(2, [3])
                this.rangeMapper.set(3, [1, 2, 3])
                this.rangeMapper.set(4, [1])
                break;

            case 16:
                this.rangeMapper.set(1, [1, 5, 9, 13])
                this.rangeMapper.set(3, [4])
                this.rangeMapper.set(4, [1, 2, 3, 4])
                this.rangeMapper.set(5, [1])
                break;

            case 25:
                this.rangeMapper.set(1, [1, 6, 11, 16, 21])
                this.rangeMapper.set(4, [5])
                this.rangeMapper.set(5, [1, 2, 3, 4, 5])
                this.rangeMapper.set(6, [1])
                break;
        }
    }

    private getCubeValue(cubeKey: number) {
        if (!this.boardMap.has(cubeKey)) return undefined;
        return this.boardMap.get(cubeKey)
    }

    private scanByRange(bound: number, start: number, prefix: Prefix) {
        const stopper = (this.rangeLength * bound) + start
        let controller = true
        const firstValue = this.getCubeValue(start)?.prefix?.toLowerCase()

        if (!prefix || !firstValue) return false;
        const cleanedPrefix = prefix.toLowerCase()
        for (let i = start; i < stopper; i += bound) {
            const cubeValue = this.getCubeValue(i)?.prefix?.toLowerCase()
            if (!cubeValue) return false
            controller = controller && (cubeValue === cleanedPrefix)
        }
        return controller
    }

    private fullScanByPrefix(prefix: Prefix) {
        let controller = false
        for (const [key, value] of this.rangeMapper.entries()) {
            const bound = key
            const startValue = value
            const valuesLength = value.length

            for (let i = 0; i < valuesLength; i++) {
                const rangeScan = this.scanByRange(bound, startValue[i], prefix)
                controller = rangeScan || controller
            }
        }
        return controller
    }

    isWinner(): { prefix: Prefix | null } {
        const isX = this.fullScanByPrefix('X')
        if (isX) return { prefix: 'X' }

        const isO = this.fullScanByPrefix('O')
        if (isO) return { prefix: 'O' }
        return { prefix: null }
    }

    isTie() {
        const iswinner = this.isWinner()
        if(iswinner.prefix) return false;

        let controller = true
        for (let i = 1; i <= this.size; i++) {
            const value = this.getCubeValue(i)
            controller = controller && (value?.prefix !== null);
        }
        return controller;

    }


}