class TimeMap {
    private keyStore = new Map<string, [string, number][]>();
    constructor() { }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if (!this.keyStore.has(key)) {
            this.keyStore.set(key, []);
        }

        this.keyStore.get(key).push([value, timestamp]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        if (!this.keyStore.has(key)) {
            return "";
        }

        const values = this.keyStore.get(key);
        let l = 0, r = values.length - 1;
        let result = '';

        while (l <= r) {
            const mid = l + Math.floor((r - l) / 2);

            if (values[mid][1] <= timestamp) {
                result = values[mid][0];
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }


        return result;
    }
}
