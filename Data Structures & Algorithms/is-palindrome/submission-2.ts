class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const len = s.length;
        let i = 0, j = len - 1;
        const regex = new RegExp("^[A-Za-z0-9]$");

        while (j > i) {
            while (j > i && !regex.test(s[i])) {
                i++;
            }

            while (j > i && !regex.test(s[j])) {
                j--;
            }

            if (s[i].toLowerCase() !== s[j].toLowerCase()) {
                return false;
            }
            i++;
            j--;
        }

        return true;
    }
}
