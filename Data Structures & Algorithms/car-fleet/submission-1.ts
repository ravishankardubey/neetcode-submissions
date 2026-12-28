class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const pairs = position.map((p, i) => [p, speed[i]]);
        pairs.sort((a, b) => a[0] - b[0]);

        console.log("pairs: ", pairs);

        const stack: number[] = [0];

        for (let i = 0; i < pairs.length; i++) {
            const time = (target - pairs[i][0]) / pairs[i][1];
            while (stack[stack.length - 1] <= time) {
                stack.pop();
            }
            stack.push(time);
        }

        return stack.length;
    }
}
