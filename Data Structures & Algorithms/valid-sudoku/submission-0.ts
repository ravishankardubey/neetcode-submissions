class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        for (let i = 0; i < 9; i++) {
            const isValid = this.checkRowColumn(board, i);

            if (!isValid) {
                return false;
            }
        }


        for (let i = 0; i < 9; i = i+3) {
            for (let j = 0; j < 9; j = j+3) {
                const isValid = this.checkGrid(board, i, j);
                if (!isValid) {
                    return false;
                }
            }
            
        }

        return true;
    }


    checkRowColumn(board: string[][], index: number): boolean {
        const rowSet = new Set();
        const colSet = new Set();

        for (let k = 0; k < 9; k++) {
            if (board[index][k] !== ".") {
                if (rowSet.has(board[index][k])) {
                    return false;
                }
                rowSet.add(board[index][k]);
            }


            if (board[k][index] !== ".") {
                if (colSet.has(board[k][index])) {
                    return false;
                }
                colSet.add(board[k][index]);
            }
        }


        return true;
    }

    checkGrid(board:string[][], i: number, j: number): boolean {
        const set = new Set();
        console.log("i: " + i + ", j: "+ j);

        for (let p = i; p < i+3; p++) {
            for (let q = j; q < j+3; q++) {
                if (board[p][q] !== "." && set.has(board[p][q])) {
                    return false;
                }

                set.add(board[p][q]);
            }
        }
        return true;
    }
}
