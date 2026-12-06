export function formatCount(n: number): string {
    if (n < 1000)
        return String(n);

    const units = [
        {value: 1_000_000_000, suffix: "B"},
        {value: 1_000_000, suffix: "M"},
        {value: 1_000, suffix: "K"}
    ];

    for (const {value, suffix} of units){
        if (n >= value){
            const scaled = Math.floor((n / value) * 10) / 10;
            return `${scaled}${suffix}`
        }
    }
    return String(n);
}