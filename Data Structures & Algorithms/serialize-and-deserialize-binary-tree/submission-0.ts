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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root: TreeNode | null): string {
        const serial = [];
        this.dfsSerialize(root, serial);

        console.log("this.serial: ", serial);
        return serial.join(',');
    }

    dfsSerialize(node: TreeNode | null, serial: string[]): void {
        if (!node) {
            serial.push("N");
            return;
        }

        serial.push(node.val.toString());
        this.dfsSerialize(node.left, serial);
        this.dfsSerialize(node.right, serial);
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data: string): TreeNode {
        const counter = [0];
        const serial = data.split(',');
        return this.dfsDeserialize(serial, counter);
    }

    dfsDeserialize(serial: string[], counter: number[]) {
        if (serial[counter[0]] === 'N') {
            counter[0]++;
            return null;
        }
        const node = new TreeNode(parseInt(serial[counter[0]]));
        counter[0]++;

        node.left = this.dfsDeserialize(serial, counter);
        node.right = this.dfsDeserialize(serial, counter);

        return node;
    }


}
