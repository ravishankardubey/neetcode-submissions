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
        // let level: number[] = [];

        const q = new Queue<TreeNode | null>();
        q.enqueue(root);

        while (!q.isEmpty()) {
            // level = [];

            const size = q.size();
            for (let i = 0; i < size; i++) {
                const node: TreeNode | null = q.dequeue();

                if (node !== null) {
                    if (i === size - 1) result.push(node.val);
                    // level.push(node.val);
                    if (node.left) q.enqueue(node.left);
                    if (node.right) q.enqueue(node.right);
                }
            }

            // if (level.length > 0) {
            //     result.push(level[level.length - 1])
            // }

        }

        return result;
    }
}
