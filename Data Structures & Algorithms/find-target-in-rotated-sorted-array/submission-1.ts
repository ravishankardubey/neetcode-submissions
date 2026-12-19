class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        /**
         * Approach
         * 1. Find the pivot, at which index the array rotated
         * 2. check from Pivot (min element) to the right
         * 3. Check from left element to pivot-1
         * 4. where ever the target belongs, start a normal binary search there
         * 5. at last return -1 if nothing is found.
         */
        let l = 0, r = nums.length - 1;
        
        while (l < r) {
            const mid = l + Math.floor((r-l)/2);
            if (nums[mid] < nums [r]) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }

        console.log("Min elem: ", nums[l]);

        let pivot = l;
        l = 0, r = nums.length - 1;

        if (target >= nums[pivot] && target <= nums[r]) {
            l = pivot;
        } else {
            r = pivot - 1;
        }

        while (l <= r) {
            pivot  = l + Math.floor((r-l)/2);

            if (nums[pivot] === target) {
                return pivot;
            } else if (nums[pivot] < target) {
                l = pivot + 1;
            } else {
                r = pivot - 1;
            }
        }

        return -1;
    }
}
