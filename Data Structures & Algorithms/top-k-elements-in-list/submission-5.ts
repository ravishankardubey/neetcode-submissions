class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map: Map<number, number> = this.getFrequencyMap(nums);
        const bucket: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        const result: Array<number> = [];

        map.forEach((freq, num) => bucket[freq].push(num));

        for (let i = bucket.length - 1; i > 0 && result.length < k; i--) {
            for (const num of bucket[i]) {
                result.push(num);
                if (result.length === k) break;
            }
        }

        return result;
    }

    getFrequencyMap(nums: number[]): Map<number, number> {
        const map = new Map<number, number>();

        for (let num of nums) {
            const freq = map.has(num) ? map.get(num) + 1 : 1;
            map.set(num, freq);
        }

        return map;
    }
}
