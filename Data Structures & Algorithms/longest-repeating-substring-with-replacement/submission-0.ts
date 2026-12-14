class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const freqMap = new Map<string, number>();
        let l = 0;
        let longest = 0;
        let mostFreq = 0;

        for (let r = 0; r < s.length; r++) {
            freqMap.set(s[r], (freqMap.get(s[r]) ?? 0) + 1);
            mostFreq = this.getMaxFreq(freqMap);

            while (((r-l+1) - mostFreq) > k) {
                freqMap.set(s[l], freqMap.get(s[l])-1);
                l++;
                mostFreq = this.getMaxFreq(freqMap);
            }

            longest = Math.max(longest, r-l+1);
        }

        return longest;
    }

    getMaxFreq = (freqMap: Map<string, number>): number => {
        let max = 0;
        freqMap.forEach((value: number) => max = Math.max(max, value));
        return max;
    }
}
