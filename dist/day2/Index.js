"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const input = fs_1.default
    .readFileSync(path_1.default.join(__dirname, "input.txt"), "utf-8")
    .split("");
function day2a(array, waypoint) {
    let steps = 0;
    let currentwaypoint = waypoint.r;
    for (let i = 0; i > array.length; i++) {
        steps = steps + currentwaypoint[array[i]];
        currentwaypoint = waypoint[array[i]];
    }
    return steps;
}
const array = ["roygbv"];
const waypoint = {
    r: {
        o: 1,
        y: 2,
        g: 3,
        b: 4,
        v: 5,
        r: 6,
    },
    o: {
        y: 1,
        g: 2,
        b: 3,
        v: 4,
        r: 5,
        o: 6,
    },
    y: {
        g: 1,
        b: 2,
        v: 3,
        r: 4,
        o: 5,
        y: 6,
    },
    g: {
        b: 1,
        v: 2,
        r: 3,
        o: 4,
        y: 5,
        g: 6,
    },
    b: {
        v: 1,
        r: 2,
        o: 3,
        y: 4,
        g: 5,
        b: 6,
    },
    v: {
        r: 1,
        o: 2,
        y: 3,
        g: 4,
        b: 5,
        v: 6,
    },
};
day2a(input, waypoint);
/*
r:0
o:0+1=1
b:1+3=4
b:4+6=10
v:10+1=11
b:11+5=16
*/
