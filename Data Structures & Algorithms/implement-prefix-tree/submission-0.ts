class TrieNode {
    children: Map<string, TrieNode>;
    isComplete: boolean;

    constructor() {
        this.children = new Map();
        this.isComplete = false;
    }
}

class PrefixTree {
    private root: TrieNode;

    constructor() {
        this.root = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word: string): void {
        let tempNode: TrieNode = this.root;
        for (const c of word) {
            if (!tempNode.children.has(c)) {
                tempNode.children.set(c, new TrieNode());
            }

            tempNode = tempNode.children.get(c);
        }

        tempNode.isComplete = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        let tempNode: TrieNode = this.root;

        for (const c of word) {
            if (!tempNode.children.has(c)) {
                return false;
            }

            tempNode = tempNode.children.get(c);
        }

        return tempNode.isComplete;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix: string): boolean {
        let tempNode: TrieNode = this.root;

        for (const c of prefix) {
            if (!tempNode.children.has(c)) {
                return false;
            }

            tempNode = tempNode.children.get(c);
        }

        return true;
    }
}
