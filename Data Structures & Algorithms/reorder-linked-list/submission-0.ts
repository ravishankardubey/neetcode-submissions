/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        let slow = head;
        let fast = head.next;


        // use slow and fast pointers to find the exact half, slow pointer will be in the middle.
        // Hence, second half would start from next pointer of slow. i.e slow. next
        while (fast !== null && fast.next !== null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        // reverse from slow.next and make sure to break the link at slow.next to split the node in two half
        let curr = slow.next;
        slow.next = null;
        let prev = null;
        while (curr) {
            let temp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = temp;
        }

        let first = head;
        let second = prev;

        // merge the two lists, first: original order. Second: reversed second half.
        while (second) {
            const temp1 = first.next;
            const temp2 = second.next;

            first.next = second;
            second.next = temp1;

            first = temp1;
            second = temp2;
        }
    }
}
