// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    // Using Map
    copyRandomList(head: Node | null): Node {
        const map = new Map<Node, Node>();
        map.set(null, null);

        let curr = head;
        while (curr) {
            const newNode = new Node(curr.val);
            map.set(curr, newNode);
            curr = curr.next;
        }

        curr = head;
        while(curr) {
            const newNode = map.get(curr);
            newNode.next = map.get(curr.next);
            newNode.random = map.get(curr.random);
            curr = curr.next;
        }

        return map.get(head);
        
    }
}
