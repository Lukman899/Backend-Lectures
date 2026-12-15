// console.log(process);
// console.log(process.version); // node.js version
// console.log(process.pid); // process id
// console.log(process.platform); // current working platform {Windows -> win32, Mac -> darwin, linux -> linux}
// console.log(process.uptime()); // seconds since process started
// setTimeout(() => {
//     console.log(process.uptime()); // seconds since process started
// }, 2000);

// console.log(process.versions);
// console.log(process.arch);


// let name = process.argv[2]
// console.log(`Hii, ${name}`);

let num1 = Number(process.argv[2]);
let operator = process.argv[3];
let num2 = Number(process.argv[4]);


if (operator === "+") {
    console.log(num1 + num2);
}
else if (operator === "-") {
    console.log(num1 - num2);
}
else if (operator === "*") {
    console.log(num1 * num2);
}
else{ 
    console.log(num1 / num2);
}
