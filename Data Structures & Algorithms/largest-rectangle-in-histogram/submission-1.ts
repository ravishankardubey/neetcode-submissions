class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        const stack: number[][] = []; // [index, height]
        let maxArea = 0;
        let i = 0;

        while (i < heights.length) {
            let index = i;

            while (stack.length > 0 && heights[i] < stack[stack.length - 1][1]) {
                const top = stack.pop();
                maxArea = Math.max(maxArea, (i - top[0]) * top[1]);
                index = top[0];
            }

            stack.push([index, heights[i]]);
            i++;
        }

        while (stack.length > 0) {
            const top = stack.pop();
            const area = (i - top[0]) * top[1];

            maxArea = Math.max(maxArea, area);
        }

        return maxArea;
    }
}
