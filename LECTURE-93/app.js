// const fs = require("node:fs"); // commonJS way to load module in a file
const fsp = require("node:fs/promises"); // only promise based {We Will Use This Mostly}
const path = require("node:path");
const os = require("node:os")


// Synchronous {1 kaam khatm hoga tab hi dusra shuru} (We Will Not Use This)

// console.log("1");

// fs.writeFileSync("hello.txt", "Hii! I am Synchronous");
// console.log("Data Write Hogaya");
// console.log("2");


// Callback Based Asynchronous {jab tak 1 kaam processing hai tab tak dusra kaam karega}

// console.log("1");/
// fs.writeFile("hello.txt", "Hii! I am Callback Based Asynchronous", (err) => {
//     if (err) {
//         console.log("Bhaiya Error Aagaya");
//     } else {
//         console.log("Data Write Hogaya");
//     }
// });
// console.log("2");


// Promise Based Asynchronous

// console.log("1");

// (async function WriteFile() {
//     try {
//         await fsp.writeFile("hello.txt", "Hii! I Am Promise Based Asynchronous");
//         console.log("Data Write Hogaya");
//     } catch (error) {
//         console.log(error.message);
//     }
// })();
// {IIFE} {in IIFE, No need to call fun, it immediately calls fun after completion of fun (Function Work)()} [IMMEDIATELY INVOKED FUNCTION EXPRESSION]


// (async function readFile() {
//     try {
//         const data = await fsp.readFile("hello.txt", "utf8");
//         console.log(data);
//     } catch (error) {
//         console.log(error.message);
//     }
// })()
// {IIFE}
// readFile();

let student = {
    Name: "Lukman",
    Gender: "Male",
    Age: 16,
}

async function writeJSON() {
    try {
        await fsp.writeFile("students.json", JSON.stringify(student, null, 2))
    } catch (error) {
        console.log(error.message);
    }
}
// writeJSON()


async function readJSON() {
    try {
        const data = await fsp.readFile("students.json", "utf-8")
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}

// readJSON()


async function append() {
    try {
        const data = await fsp.appendFile("hello.txt", "Hello Ji\n")
    } catch (error) {
        console.log(error.message);
    }
}

// append()


async function deleteFile(path) {
    try {
        await fsp.unlink(path)
    } catch (error) {
        console.log(error.message);
    }
}

// deleteFile("students.json")

async function createFolder() {
    try {
        // await fsp.mkdir("media/photos/2026",{
        //     recursive : true
        // });
        await fsp.writeFile("media/photos/2026/img.png", "photo", {
            recursive: true
        });
    } catch (error) {
        console.log(error.message);
    }
}

// createFolder()

async function readFolder() {
    try {
        const data = await fsp.readdir(__dirname,
            {
                recursive: true
            }
        );
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

// readFolder()

async function renameFolder() {
    try {
        const data = await fsp.rename("helloJi.txt", "hello.txt",
            {
                recursive: true
            }
        );
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
// renameFolder()


// console.log(__dirname);
// console.log(__filename);

async function readUsers(params) {
  try {
    const data = await fsp.readFile(path.join("data", "users.json"), "utf8");
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

// readUsers();

// console.log(path.join("data", "users.json"));
// console.log(path.resolve("data", "users.json"));

// console.log(path.basename("media/photos/2026/img.png"));
// console.log(path.extname("media/photos/2026/img.png"));
// console.log(path.isAbsolute(__dirname));
// console.log(path.parse("media/photos/2026/img.png"));


// console.log(os.arch());
// console.log(os.availableParallelism());
// console.log(os.cpus().length);
// console.log(os.version());
// console.log(os.userInfo());
// console.log(os.machine());
// console.log(os.uptime());
// console.log(os.platform());
// console.log(os.totalmem());
// console.log(os.freemem());
console.log(os.release());