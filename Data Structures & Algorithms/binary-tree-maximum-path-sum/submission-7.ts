/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    private maxSum: number;
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxPathSum(root: TreeNode | null): number {
        this.maxSum = -Infinity;
        this.dfs(root);
        return this.maxSum;
    }

    dfs(node: TreeNode | null): number {
        if (!node) {
            return 0;
        }

        const left = Math.max(this.dfs(node.left), 0);
        const right = Math.max(this.dfs(node.right), 0);

        const currPathSum = node.val + left + right;

        this.maxSum = Math.max(this.maxSum, currPathSum);

        return node.val + Math.max(left, right);
    }
}
