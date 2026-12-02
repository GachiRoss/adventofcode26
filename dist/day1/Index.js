"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const input = fs_1.default
    .readFileSync(path_1.default.join(__dirname, "input.txt"), "utf-8")
    .split("\n")
    .filter(Boolean)
    .map(Number);
function day1a(array) {
    function freqinlist(array) {
        const freq = {};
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
function day1b(array) {
    function freqinlist(array) {
        const freq = {};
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
