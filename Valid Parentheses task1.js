// Valid Parentheses

let s = "()[]{}";

let stack = [];
let valid = true;

for (let i = 0; i < s.length; i++) {
    let ch = s[i];

    if (ch === "(" || ch === "[" || ch === "{") {
        stack.push(ch);
    } else {
        let last = stack.pop();

        if (
            (ch === ")" && last !== "(") ||
            (ch === "]" && last !== "[") ||
            (ch === "}" && last !== "{")
        ) {
            valid = false;
            break;
        }
    }
}

if (stack.length !== 0) {
    valid = false;
}

if (valid) {
    console.log("Valid Parentheses");
} else {
    console.log("Invalid Parentheses");
}