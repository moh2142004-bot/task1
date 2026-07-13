// Find the Index of the First Occurrence in a String

let haystack = "hello";
let needle = "ll";

let index = -1;

for (let i = 0; i <= haystack.length - needle.length; i++) {

    let found = true;

    for (let j = 0; j < needle.length; j++) {

        if (haystack[i + j] !== needle[j]) {
            found = false;
            break;
        }

    }

    if (found) {
        index = i;
        break;
    }

}

console.log("Index: " + index);