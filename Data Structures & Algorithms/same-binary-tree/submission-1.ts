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
// Cleaned up solution
class Solution {
    /**
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
        if (!p || !q) {
            return p === q;
        }

        return p.val === q.val && this.isSameTree(p.left, q.left) && this.isSameTree(p.right, q.right);
    }
}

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

// class Solution {
//     /**
//      * @param {TreeNode} p
//      * @param {TreeNode} q
//      * @return {boolean}
//      */
//     isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
//         return this.dfs(p, q);
//     }

//     dfs (pCurr: TreeNode | null, qCurr: TreeNode | null): boolean {
//         if (!pCurr && qCurr || pCurr && !qCurr) {
//             return false;
//         }

//         if (!pCurr && !qCurr) {
//             return true;
//         }

//         const left = this.dfs(pCurr.left, qCurr.left);
//         const right = this.dfs(pCurr.right, qCurr.right);

//         return pCurr.val === qCurr.val && left && right;
//     }
// }
