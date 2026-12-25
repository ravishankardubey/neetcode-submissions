class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const numSet = new Set<number>();
        let maxLength = 0;
        for (let num of nums) {
            numSet.add(num);
        }

        for (let num of numSet) {
            if (numSet.has(num-1)) {
                continue;
            }


            let tempLen = 0;
            let start = num;
            while (numSet.has(start)) {
                tempLen++;
                start++;
            }

            maxLength = Math.max(maxLength, tempLen);
        }

        return maxLength;
    }
}

// class Solution {
//     /**
//      * @param {number[]} nums
//      * @return {number}
//      */
//     longestConsecutive(nums: number[]): number {
//         const numSet = new Set<number>();
//         const startNums: number[] = [];

//         for (let num of nums) {
//             numSet.add(num);
//         }

//         for (let num of nums) {
//             if (!numSet.has(num-1)) {
//                 startNums.push(num);
//             }
//         }

//         let maxLength = 0;

//         let tempLen = 0;
//         for (let sNum of startNums) {
//             while(numSet.has(sNum++)) {
//                 tempLen++;
//             }

//             maxLength = Math.max(maxLength, tempLen);
//             tempLen = 0;
//         }

//         return maxLength;
//     }
// }
