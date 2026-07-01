// Q1

let h1 = 5;
let m1 = 30;

let hourAngle1 = (h1 % 12) * 30 + m1 * 0.5;
let minuteAngle1 = m1 * 6;

let angle1 = Math.abs(hourAngle1 - minuteAngle1);

let smallerAngle1 = Math.min(angle1, 360 - angle1);

console.log(smallerAngle1);

// Q2

let year2 = 2012;

if ((year2 % 400 === 0) || (year2 % 4 === 0 && year2 % 100 !== 0)) {
    console.log("Leap Year");
} else {
    console.log("Non Leap Year");
}

// Q3

let num3 = 28;

let sum3 = 0;

for (let i = 1; i <= num3; i++) {
    if (num3 % i === 0) {
        sum3 += i;
    }
}

if (sum3 === num3) {
    console.log("YES");
} else {
    console.log("NO");
}

// Q4

let num4 = 1900;

let reversed4 = 0;

while (num4 > 0) {
    let digit4 = num4 % 10;
    reversed4 = reversed4 * 10 + digit4;
    num4 = Math.floor(num4 / 10);
}

console.log(reversed4);

// Q5

let s15 = "Hii this is Prepbuddy";
let s25 = "Prepbuddy";

if (s15.includes(s25)) {
    console.log("YES");
} else {
    console.log("NO");
}