class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (s.length < t.length) {
            return "";
        }

        let l = 0, r = 0;
        let foundAnswer = false;
        const need = t.length;
        let has = 0;
        let window = [0, s.length];
        const map = new Map<string, number>();
        const seen = new Map<string, number>();

        for (const char of t) {
            const count = map.has(char) ? map.get(char) + 1 : 1;
            map.set(char, count);
        }

        while (l <= r && r <= s.length) {
            if (has !== need) {
                const count = (seen.get(s[r]) ?? 0) + 1;
                seen.set(s[r], count);
                if (map.has(s[r]) && count <= map.get(s[r])!) {
                    has++;
                }
                
                r++;

                if (has === need) {
                    foundAnswer = true;
                    window = window[1] - window[0] >= r - l ? [l, r] : window;
                }

            } else {
                foundAnswer = true;
                window = window[1] - window[0] > r - l ? [l, r] : window;

                const count = seen.get(s[l])!;
                if (map.has(s[l]) && count <= map.get(s[l])!) {
                    has--;
                }
                seen.set(s[l], count - 1);
                l++;
            }
        }

        return foundAnswer ? s.substring(window[0], window[1]) : "";
    }
}
