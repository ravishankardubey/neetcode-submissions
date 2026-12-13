class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups = new Map<string, string[]>();

        for (const str of strs) {
            const count = new Array(26).fill(0);

            for (let i = 0; i < str.length; i++) {
                count[str.charCodeAt(i)-97]++;
            }

            const key = count.join(',');
            const group = groups.get(key);

            if (group) {
                group.push(str);
            } else {
                groups.set(key, [str]);
            }
        }

        return [...groups.values()];
    }
}