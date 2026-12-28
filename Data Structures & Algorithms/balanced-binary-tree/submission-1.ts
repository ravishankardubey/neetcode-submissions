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
    private balanced: boolean;
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root: TreeNode | null): boolean {
        this.balanced = true;
        this.dfs(root);
        return this.balanced;
    }

    dfs(curr: TreeNode | null) {
        if (!curr) {
            return 0;
        }

        const left = this.dfs(curr.left);
        const right = this.dfs(curr.right);

        this.balanced = this.balanced ? Math.abs(left - right) <= 1 : false;

        return 1 + Math.max(left, right);
    }
}
