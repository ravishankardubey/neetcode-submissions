class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack: string[] = [];

        const MAP: { [key: string]: string } = {
            "]": "[",
            "}": "{",
            ")": "("
        };

        for (const char of s) {
            if (MAP[char]) {
                if (stack.pop() !== MAP[char]) {
                    return false;
                }
            } else {
                stack.push(char);
            }
        }

        return stack.length === 0;
    }
}
