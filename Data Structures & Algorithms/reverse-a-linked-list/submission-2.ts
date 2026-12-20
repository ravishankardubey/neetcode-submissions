/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

// Recursive Approach
class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
        if (!head) {
            return null;
        }

        let newHead = head;

        if (head.next) {
            newHead = this.reverseList(head.next);
            head.next.next = head;
        }

        head.next = null;

        return newHead;

    }
}
