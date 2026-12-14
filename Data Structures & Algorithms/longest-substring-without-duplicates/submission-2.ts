class Solution {
    /**
     * @param {string} s
     * @return {number}
     */

    // using Map
    lengthOfLongestSubstring(s: string): number {
        const map = new Map<string, number>();
        let max = 0;
        let i = 0, j = 0;

        while (i < s.length) {
            if (map.has(s[i])) {
                let k = j
                j = map.get(s[i])+1;
                while (k < j) {
                    map.delete(s[k]);
                    k++;
                }
            }
            map.set(s[i], i);
            i++;
            max = Math.max(max, i-j);
        }

        return max;
    }
}
