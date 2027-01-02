class TrieNode {
    children: Map<string, TrieNode>;
    word: boolean;

    constructor() {
        this.children = new Map();
        this.word = false;
    }
}

class WordDictionary {
    private root: TrieNode;

    constructor() {
        this.root = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word: string): void {
        let temp = this.root;

        for (const c of word) {
            if (!temp.children.has(c)) {
                temp.children.set(c, new TrieNode);
            }

            temp = temp.children.get(c);
        }

        temp.word = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        return this.dfs(word, this.root);
    }

    dfs(word: string, node: TrieNode) {
        if (word.length === 0) {
            return node.word;
        }

        let temp = node;

        for (let i = 0; i < word.length; i++) {
            if (temp.children.has(word[i])) {
                temp = temp.children.get(word[i]);
            } else if (word[i] === ".") {
                for (const child of temp.children.values()) {
                    if (temp.children.size > 0 && this.dfs(word.substring(i + 1), child)) {
                        return true;
                    }
                }
                return false;
            } else {
                return false;
            }
        }

        return temp.word;
    }
}
