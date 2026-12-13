class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let encodedStrs: string[] = [];
        for (let str of strs) {
            encodedStrs.push(`${str.length}#${str}`);
        }
        return encodedStrs.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let i = 0;
        const decodedStrs: string[] = [];

        while (i < str.length) {
            const j = str.indexOf('#', i);
            const len = parseInt(str.substring(i,j), 10);

            decodedStrs.push(str.substring(j + 1, j + 1 + len));

            i = j+1+len;
        }

        return decodedStrs;
    }
}
