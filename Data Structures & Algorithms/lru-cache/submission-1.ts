// Javscript Map approach: Map always maintains the order in which elements are entered.
class LRUCache {
    private cache: Map<number, number>;
    private cap: number;
    /**
     * @param {number} capacity
     */
    constructor(capacity: number) {
        this.cap = capacity;
        this.cache = new Map();
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        if (this.cache.has(key)) {
            const val = this.cache.get(key);
            this.cache.delete(key);
            this.cache.set(key, val);
            return val;
        }

        return -1;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        this.cache.set(key, value);

        if (this.cache.size > this.cap) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
    }
}

// Doubly LinkedList approach
// class Node {
//     key: number;
//     val: number;
//     prev: Node | null;
//     next: Node | null;


//     constructor(key: number, val: number) {
//         this.key = key;
//         this.val = val;
//         this.prev = null;
//         this.next = null;
//     }
// }

// class LRUCache {
//     private cap: number;
//     private cache: Map<number, Node>;
//     private left: Node;
//     private right: Node;
//     /**
//      * @param {number} capacity
//      */
//     constructor(capacity: number) {
//         this.cap = capacity;
//         this.cache = new Map();

//         // crearing dummy nodes and doubly linking them
//         this.left = new Node(0,0);
//         this.right = new Node(0,0);
//         this.left.next = this.right;
//         this.right.prev = this.left;
//     }

//     private insert(node: Node): void {
//         const prevNode = this.right.prev;
//         prevNode.next = node;
//         node.prev = prevNode;
//         node.next = this.right;
//         this.right.prev = node;
//     }

//     private remove(node: Node): void {
//         const prevNode = node.prev;
//         const nextNode = node.next;
//         prevNode.next = nextNode
//         nextNode.prev = prevNode;
//     }

//     /**
//      * @param {number} key
//      * @return {number}
//      */
//     get(key: number): number {
//         if (this.cache.has(key)) {
//             const node = this.cache.get(key);
//             this.remove(node);
//             this.insert(node);
//             return node.val;
//         }

//         return -1;
//     }

//     /**
//      * @param {number} key
//      * @param {number} value
//      * @return {void}
//      */
//     put(key: number, value: number): void {
//         if (this.cache.has(key)) {
//             this.remove(this.cache.get(key));
//         }

//         const newNode = new Node(key, value);
//         this.cache.set(key, newNode);
//         this.insert(newNode);

//         if (this.cache.size > this.cap) {
//             const lru = this.left.next;
//             this.remove(lru);
//             this.cache.delete(lru.key);
//         }
//     }
// }
