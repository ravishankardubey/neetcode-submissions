class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let maxWater = 0, i = 0, j = heights.length - 1;

        while (i < j) {
            maxWater = Math.max(maxWater, Math.min(heights[i], heights[j]) * (j-i));

            if (heights[i] < heights[j]) {
                i++;
            } else {
                j--;
            }
        }

        return maxWater;
    }
}
