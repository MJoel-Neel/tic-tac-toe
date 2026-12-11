import type { BoardMap, Level, Prefix } from "../../store/xoxo/xoxo.store"

export default class Computer {
    private boardMap: BoardMap
    private rangeMapper: Map<number, number[]>
    public size: number
    private rangeLength: number
    private prefix: Prefix
    private difficuly: Level

    constructor(boardMap: BoardMap, difficulty: Level, prefix: Prefix) {
        this.boardMap = boardMap
        this.prefix = prefix
        this.size = Math.floor(Math.sqrt(this.boardMap.size)) ** 2
        this.rangeMapper = new Map()
        this.rangeLength = Math.sqrt(this.size)
        this.difficuly = difficulty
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

    private createRange(start: number, bound: number,
        length?: number) {
        const size = length ?? this.rangeLength
        return Array.from({ length: size }, (_, i) => (i * bound) + start)
    }

    private stat(arr: number[]) {
        const statistic: Record<number, number> = {}
        arr.map((element) => {
            if (statistic[element]) {
                statistic[element] += 1
                return;
            }
            statistic[element] = 1
        })

        const reorganizedArr: Record<number, number>[] = []

        for (const [key, value] of Object.entries(statistic)) {
            reorganizedArr.push({ [key]: value })
        }

        return reorganizedArr
    }

    private sortArr(arr: Record<number, number>[]) {
        const compareFn = (
            a: Record<number, number>,
            b: Record<number, number>) => {
            if (Object.values(a) < Object.values(b)) return 1;
            if (Object.values(a) > Object.values(b)) return -1;
            return 0
        }
        return arr.sort(compareFn)
    }

    private diagnose(
        range: number[],
        prefix: Prefix = this.prefix
    ) {
        if (!prefix) return;

        let isInteresting = true
        let emptyFields: { length: number, fields: number[] } = { length: 0, fields: [] }
        let filledFields: { length: number, fields: number[] } = { length: 0, fields: [] }


        range.map((element) => {
            const fieldPrefix = this.boardMap.get(element)?.prefix
            if (!fieldPrefix) {
                emptyFields = {
                    ...emptyFields, length: emptyFields.length + 1,
                    fields: [...emptyFields.fields, element]
                }
                return;
            }

            if (fieldPrefix !== prefix) {
                isInteresting = false
            }

            filledFields = {
                ...filledFields, length: filledFields.length + 1,
                fields: [...filledFields.fields, element]
            }

        })

        return {
            isInteresting,
            filledFields,
            emptyFields
        }

    }

    private options() {
        const winningOptions: Array<number[]> = []
        for (const [key, value] of this.rangeMapper.entries()) {
            const bound = key
            value.map((start) => {
                const newRange = this.createRange(start, bound)
                winningOptions.push(newRange)

            })
        }
        return winningOptions
    }

    private think(prefix: Prefix) {
        const allOptions = this.options()
        let interestingFiels: number[] = []

        allOptions.map((option) => {
            const diagnostic = this.diagnose(option, prefix)
            if (!diagnostic || !diagnostic?.isInteresting) return;
            interestingFiels.push(...diagnostic.emptyFields.fields)
        })

        return interestingFiels;
    }

    private random(arr?: number[]) {
        if (!arr || arr.length === 0) {
            const emptyFields: number[] = []
            for (let i = 1; i <= this.size; i++) {
                const prefix = this.getCubeValue(i)?.prefix
                if (!prefix) emptyFields.push(i)

            }
            return emptyFields[Math.floor(Math.random() * emptyFields.length)]
        }

        return arr[Math.floor(Math.random() * arr.length)]
    }


    private isHot() {
        const allOptions = this.options()
        for (let i = 0; i < allOptions.length; i++) {
            const winningDiagnostic = this.diagnose(allOptions[i], this.prefix)
            if (winningDiagnostic?.isInteresting
               && winningDiagnostic.emptyFields.length === 1
            ) {
                const field = winningDiagnostic.emptyFields.fields[0]
                return {status: true, field}
            }

            const blockingDiagnostic = this.diagnose(allOptions[i], this.prefix === 'O' ? 'X' : 'O')
            if (blockingDiagnostic?.isInteresting
                && blockingDiagnostic.emptyFields.length === 1
            ) {
                const field = blockingDiagnostic.emptyFields.fields[0]
                return {status: true, field}
            }

        }

        return { status: false, field: 0 }
    }

    go() {
        const { status, field } = this.isHot()
        if (status) return field;

        const winningFields = this.think(this.prefix)
        const blockingFields = this.think(this.prefix === 'O' ? 'X' : 'O')


        if (this.difficuly === 'medium') {
            if (winningFields.length > 0) return this.random(winningFields)
            if (blockingFields.length > 0) return this.random(blockingFields)
        }

        if (this.difficuly === 'high') {
            if (winningFields.length > 0) {
                const sortedFields = this.sortArr(this.stat(winningFields))
                const firstElement = sortedFields[0]
                const firstKey = Object.keys(firstElement)[0]
                return parseInt(firstKey, 10)
            }
            if (blockingFields.length > 0) {
                const sortedFields = this.sortArr(this.stat(blockingFields))
                const firstElement = sortedFields[0]
                const firstKey = Object.keys(firstElement)[0]
                return parseInt(firstKey, 10)
            }
        }


        return this.random()
    }

}