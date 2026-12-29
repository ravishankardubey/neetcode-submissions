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

// Using Iterative approach
class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(
        root: TreeNode | null,
        p: TreeNode | null,
        q: TreeNode | null,
    ) {
        if (!root || !p || !q) {
            return null;
        }

        let head = root;

        while (true) {
            if (Math.max(p.val, q.val) < head.val) { // this means, p & q both are in left side
                head = head.left;
            } else if (Math.min(p.val, q.val) > head.val) { // this means, p & q both are in right side
                head = head.right;
            } else { // this means, p & q share the same ancestor
                return head;
            }
        }
    }
}

// Using Recursion
// class Solution {
//     /**
//      * @param {TreeNode} root
//      * @param {TreeNode} p
//      * @param {TreeNode} q
//      * @return {TreeNode}
//      */
//     lowestCommonAncestor(
//         root: TreeNode | null,
//         p: TreeNode | null,
//         q: TreeNode | null,
//     ) {
//         if (!root || !p || !q) {
//             return null;
//         }

//         if (Math.max(p.val, q.val) < root.val) {
//             return this.lowestCommonAncestor(root.left, p, q);
//         } else if (Math.min(p.val, q.val) > root.val) {
//             return this.lowestCommonAncestor(root.right, p, q);
//         } else {
//             return root;
//         }
//     }
// }
