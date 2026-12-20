/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

// Iterative Approach
class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
       let curr = head;
       let pre = null;

       while (curr) {
        let temp = curr.next;
        curr.next = pre;
        pre = curr;
        curr = temp;
       }

       return pre;
    }
}
