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
    private resultNodes: number[] = [];
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root: TreeNode | null): number {
        this.resultNodes = [];
        const maxNodes: number[] = [Number.MIN_SAFE_INTEGER];

        if (root) {
            this.dfs(root, maxNodes);
        }

        return this.resultNodes.length;
    }


    dfs(node: TreeNode | null, maxNodes: number[]): number {
        if (!node) {
            return 0;
        }

        const max = maxNodes[maxNodes.length - 1];
        if (node.val >= max) {
            this.resultNodes.push(node.val);
        }


        maxNodes.push(Math.max(node.val, max));
        this.dfs(node.left, maxNodes);
        this.dfs(node.right, maxNodes);
        maxNodes.pop();
    }
}
