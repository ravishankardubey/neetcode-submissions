class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const len = height.length;
        const prefixMax: number[] = new Array(len);
        const suffixMax: number[] = new Array(len);
        let trappedWater = 0;

        prefixMax[0] = height[0];
        suffixMax[len-1] = height[len-1];

        for (let i = 1; i < len; i++) {
            prefixMax[i] = Math.max(height[i], prefixMax[i-1]);
            suffixMax[len-1-i] = Math.max(height[len-1-i], suffixMax[len-i]);
        }

        // console.log(prefixMax);
        // console.log(suffixMax);

        for (let i = 0; i < len; i++) {
            trappedWater += Math.min(prefixMax[i], suffixMax[i]) - height[i];
        }
        
    
        return trappedWater;
    }
}
