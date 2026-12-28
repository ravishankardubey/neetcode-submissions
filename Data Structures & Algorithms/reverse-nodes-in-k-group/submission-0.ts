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
     * @param {number} k
     * @return {ListNode}
     */
    reverseKGroup(head: ListNode | null, k: number): ListNode {
        let dummy = new ListNode(0);
        dummy.next = head;

        let groupPrev = dummy;

        while (true) {
            let kth = this.getKth(groupPrev, k);

            if (!kth) {
                break;
            }

            let groupNext = kth.next;

            let pre = kth.next, curr = groupPrev.next;

            while (curr != groupNext) {
                let temp = curr.next;
                curr.next = pre;
                pre = curr;
                curr = temp;
            }

            let temp = groupPrev.next;
            groupPrev.next = kth;
            groupPrev = temp;
        }

        return dummy.next;
    }

    getKth(curr, k) {
        while (curr && k > 0) {
            curr = curr.next;
            k--;
        }

        return curr;
    }
}
