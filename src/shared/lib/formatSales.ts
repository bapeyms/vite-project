export function formatSales(n: number): string {
    if (n < 50)
        return ""

    let rounded: number;
    if (n < 100)
        rounded = Math.floor(n / 50) * 50;
    else if (n < 1000)
        rounded = Math.floor(n / 100) * 100;
    else if (n < 10_000)
        rounded = Math.floor(n / 1000) * 1000;
    else
        rounded = Math.floor(n / 10_000) * 10_000;

    const text = rounded >= 1000 ? `${rounded / 1000}K` : String(rounded);
    return `${text}+ bought in past month`
}