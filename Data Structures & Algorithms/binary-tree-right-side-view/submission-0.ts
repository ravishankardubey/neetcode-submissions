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
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        const result: number[] = [];
        let level: number[] = [];

        const q = new Queue<TreeNode | null>();
        q.enqueue(root);

        while (!q.isEmpty()) {
            level = [];

            for (let i = q.size(); i > 0; i--) {
                const node: TreeNode | null = q.dequeue();

                if (node !== null) {
                    level.push(node.val);
                    q.enqueue(node.left);
                    q.enqueue(node.right);
                }
            }

            if (level.length > 0) {
                result.push(level[level.length - 1])
            }

        }

        return result;
    }
}
