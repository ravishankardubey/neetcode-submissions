class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let encodedStr = "";
        for (let str of strs) {
            encodedStr += `${str.length}#${str}`;
        }

        return encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let i = 0, j = 0;
        const decodedStrs: Array<string> = [];

        while (j < str.length) {
            while (str[j] !== "#" && j < str.length) {
                j++;
            }

            const len = parseInt(str.substring(i,j), 10);
            const substr = str.substring(j+1, j+1+len);
            decodedStrs.push(substr);
            i = j= j+1+len;
        }

        return decodedStrs;
    }
}
