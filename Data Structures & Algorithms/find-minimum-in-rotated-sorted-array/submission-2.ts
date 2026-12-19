class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        const len = nums.length;

        // if (nums[len-1] > nums[0]) {
        //     return nums[0];
        // }


        let l = 0,  r = len-1;

        while (l < r) {
            const mid = l + Math.floor((r-l) / 2);
            if (nums[mid] < nums[r]) {
                r = mid;
            } else {
                l = mid+1;
            }
        }
        return nums[l];
    }
}
