class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        const fMap = new Map<string, number>(); // Frequency map of s1 (never modified)
        const winMap = new Map<string, number>(); // Frequency map of the current window
        const addChar = (char: string, map: Map<string, number>) => map.set(char, (map.get(char) ?? 0) + 1);
        const removeChar = (char: string, map: Map<string, number>) => map.set(char, map.get(char)! - 1);
        const n = s1.length;
        let l = 0, r = 0;

        if (s1.length > s2.length) {
            return false;
        }

        for (const char of s1) {
            addChar(char, fMap);
        }

        while (r < s2.length) {
            // Grow the window by one character on the right.
            addChar(s2[r], winMap);

            // Once the window is too long, shrink it from the left by one.
            if (r - l + 1 > n) {
                removeChar(s2[l], winMap);
                l++;
            }

            // Window has exactly n characters: check whether it matches s1.
            if (r - l + 1 === n) {
                let matches = true;
                for (const [char, count] of fMap) {
                    if ((winMap.get(char) ?? 0) !== count) {
                        matches = false;
                        break;
                    }
                }
                if (matches) return true;
            }

            r++;
        }

        return false;
    }
}