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
    private inOrder: number[] = [];
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root: TreeNode | null, k: number): number {
        this.inOrder = [];

        this.dfs(root);

        return this.inOrder[k - 1];

    }

    dfs(node: TreeNode | null): void {

        if (!node) {
            return null;
        }

        this.dfs(node.left);
        this.inOrder.push(node.val)
        this.dfs(node.right);
    }
}
