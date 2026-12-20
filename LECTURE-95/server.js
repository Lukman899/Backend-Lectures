import http from "node:http";
const Shoes = [
    { "title": "Nike", "Price": 5645 },
    { "title": "Relaxo", "Price": 453 },
    { "title": "Adidas", "Price": 695 },
    { "title": "Jordan", "Price": 9584 },
]
const Phones = [
    { "title": "Realme 8s", "Price": 45332 },
    { "title": "Iphone 200", "Price": 4546421 },
    { "title": "Samsung 2000", "Price": 211324 },
    { "title": "IQOO", "Price": 42154 },
]
// Returns a new instance of Server.
const server = http.createServer((req, res) => {
    // console.log("HTTP Method", req.method);
    // console.log("HEADERS", req.headers);
    // res.statusCode = "500"
    // res.end("Hello, This Is Response")
    // console.log("request has arrived");
    let url = req.url;
    let method = req.method;
    if (url === "/") {
        res.end("Welcome To The E-Commerce Website");
    }
    else if (url === "/shoes" && method === "GET") {
        res.setHeader("Content-type", "application/json")
        res.end(JSON.stringify(Shoes));
    }
    else if (url === "/shoes" && method === "POST") {
        req.on("data", (chunks) => {
            Shoes.push(JSON.parse(chunks.toString()))
        })
        res.end("shoes added" );
    }
    else if (url === "/phones") {
        res.setHeader("Content-type", "application/json")
        res.end(JSON.stringify(Phones));

    }
    else {
        res.end("Not Found");
    }


});
server.listen(3000, () => {
    console.log("Server Started On Port", 3000);
});