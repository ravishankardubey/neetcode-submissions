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
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        let result: number[][] = [];

        if(!root) {
            return result;
        }

        const q = new Queue();
        q.push(root);

        while(!q.isEmpty()) {
            let level: number[] = [];

            for (let i = q.size(); i > 0; i--) {
                let node: TreeNode | null = q.pop();
                if (node !== null) {
                    level.push(node.val);
                    q.push(node.left);
                    q.push(node.right);
                }
            }

            if (level.length > 0) {
                result.push(level);
            }
        }
        return result;
    }

    
}
