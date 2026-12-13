class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefix = new Array(nums.length+1);
        const suffix = new Array(nums.length+1);

        prefix[0] = 1;
        suffix[nums.length] = 1;

        for (let i = 0; i < nums.length; i++) {
            prefix[i+1] = nums[i]*prefix[i];
            
            const index = nums.length-1-i;
            suffix[index] = nums[index]*suffix[index+1];
        }

        const result: number[] = [];

        for (let i = 0; i < nums.length; i++) {
            result.push(prefix[i]*suffix[i+1]);
        }

        return result;
    }
}
