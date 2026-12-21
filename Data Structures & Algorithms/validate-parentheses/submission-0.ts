class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack: string[] = [];

        const MAP = {
            "]": "[",
            "}": "{",
            ")": "("
        };

        for (const char of s) {
            if (MAP[char]) {
                const top = stack.pop();
                if (!top || MAP[char] !== top) {
                    return false;
                }
            } else {
                stack.push(char);
            }
        }

        return stack.length === 0;
    }
}
