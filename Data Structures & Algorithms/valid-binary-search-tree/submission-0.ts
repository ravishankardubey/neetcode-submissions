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
     * @return {boolean}
     */
    isValidBST(root: TreeNode | null): boolean {
        return this.isValid(root, Math.max(), Math.min());
    }

    isValid(node: TreeNode | null, leftVal: number, rightVal: number): boolean {
        if (!node) {
            return true;
        }

        if (node.val > leftVal && node.val < rightVal) {
            return this.isValid(node.left, leftVal, node.val) && this.isValid(node.right, node.val, rightVal);
        } else {
            return false;
        }
    }

}
