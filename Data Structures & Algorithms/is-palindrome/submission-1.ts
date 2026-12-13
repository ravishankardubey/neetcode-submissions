class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const len = s.length;
        let i = 0, j = len-1;
        const regex = new RegExp("^[A-Za-z0-9]$");
        
        while (j > i) {
            while(!regex.test(s[i]) && j>i) {
                i++;
            }

            while(!regex.test(s[j]) && j>i) {
                j--;
            }

            if(s[i].toLowerCase() !== s[j].toLowerCase()) {
                return false;
            }
            i++;
            j--;
        }

        return true;
    }
}
