import fs from "fs";
import path from "path";
const input = fs
    .readFileSync(path.join(__dirname, "input.txt"), "utf-8")
    .split("\n")
    .filter(Boolean)
    .map(Number);

function day1a(array: number[]): number {
    function freqinlist(array: number[]): Record<number, number> {
        const freq: Record<number, number> = {};
        for (const num of array) {
            freq[num] = (freq[num] || 0) + 1;
        }
        return freq;
    }

    const top3 = Object.entries(freqinlist(array))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([num]) => parseInt(num));
    const top3mult = top3.reduce((acc, num) => {
        console.log(`acc: ${acc}, num: ${num}`);
        return acc * num;
    }, 1);

    return top3mult;
}

function day1b(array: number[]): number {
    function freqinlist(array: number[]): Record<number, number> {
        const freq: Record<number, number> = {};
        for (const num of array) {
            freq[num] = (freq[num] || 0) + 1;
        }
        return freq;
    }

    const bottom3 = Object.entries(freqinlist(array))
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3)
        .map(([num]) => parseInt(num));
    const bottom3mult = bottom3.reduce((acc, num) => {
        console.log(`acc: ${acc}, num: ${num}`);
        return acc * num;
    }, 1);

    return bottom3mult;
}

const array = [
    1, 1, 2, 2, 3, 4, 5, 2, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10,
    10, 2,
];
console.log(day1a(input));
console.log(day1b(input));
