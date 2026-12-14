class Solution {
    lengthOfLongestSubstring(s: string): number {
        const map = new Map<string, number>;
        let l = 0;
        let longest = 0;

        for (let r = 0; r < s.length; r++) {
            if (map.has(s[r])) {
                l = Math.max(map.get(s[r]) + 1, l);
            }

            map.set(s[r], r);
            longest = Math.max(longest, r-l+1);
        }

        return longest;
    }
}

// Time complexity: O(n)
// Space complexity: O(m)
// class Solution {
//     /**
//      * @param {string} s
//      * @return {number}
//      */
//     lengthOfLongestSubstring(s: string): number {
//         const set = new Set<string>();
//         let l = 0;
//         let longest = 0;

//         for (let r = 0; r < s.length; r++) {
//             while (set.has(s[r])) {
//                 set.delete(s[l]);
//                 l++;
//             }

//             set.add(s[r]);
//             longest = Math.max(longest, r-l);
//         }

//         return longest;
//     }
// }

// With Map
// class Solution {
//     /**
//      * @param {string} s
//      * @return {number}
//      */

//     // using Map
//     lengthOfLongestSubstring(s: string): number {
//         const map = new Map<string, number>();
//         let max = 0;
//         let i = 0, j = 0;

//         while (i < s.length) {
//             if (map.has(s[i])) {
//                 let k = j
//                 j = map.get(s[i])+1;
//                 while (k < j) {
//                     map.delete(s[k]);
//                     k++;
//                 }
//             }
//             map.set(s[i], i);
//             i++;
//             max = Math.max(max, i-j);
//         }

//         return max;
//     }
// }
