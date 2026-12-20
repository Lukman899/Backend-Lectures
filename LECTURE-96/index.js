import express from "express"
const server = express();

server.get("/", (req,res) => {
    res.end("Hello, This Is An Express Server") //BLACK BG
    // res.send("Hello, This Is An Express Server") //WHITE BG
})

server.get("/users", (req,res) => {
    res.json({Name: "Lukman", Age: 16});
})

server.listen(8000, () => {
    console.log("Server Is Running On Port", 8000);
})