class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const n = matrix.length;
        const m = matrix[0].length;


        
        for (let i = 0; i < n; i++) {
            if (matrix[i][0] <= target && matrix[i][m-1] >= target) {
                let l = 0, r = m-1;

                while (l <= r) {
                    const mid = l + Math.floor((r - l) / 2);
                    if (matrix[i][mid] > target) {
                        r = mid - 1;
                    } else if (matrix[i][mid] < target) {
                        l = mid + 1;
                    } else {
                        return true;
                    }
                }
            }
        }

        return false;
    }
}
