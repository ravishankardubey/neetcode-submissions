class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const len = temperatures.length;
        const result: number[] = new Array(len).fill(0);
        const stack: number[][] = [];

        for (let i = 0; i < len; i++) {
            if (stack.length === 0 || stack[stack.length-1][0] >= temperatures[i]) {
                stack.push([temperatures[i], i]);
            } else {
                while (stack.length > 0 && stack[stack.length-1][0] < temperatures[i]) {
                    const top: number[] = stack.pop();
                    result[top[1]] = i - top[1];
                }
                stack.push([temperatures[i], i]);
            }
        }

        return result;
    }
}
