import express from "express";
import products from "./Products.json" with {type: 'json'};
import students from "./Students.json" with {type: 'json'};
const app = express();
app.use(express.text());
app.use(express.json());


app.get("/", (req, res) => {
    res.status(201)
    res.send("Hii");

})
app.get("/about", (req, res) => {
    res.send("About Us");
})
app.get("/contact", (req, res) => {
    res.send("Contact Us");
})



// Request Parameter -> GET Method {Good Practice}


app.get("/students/:id", (req, res) => {
    const { id } = req.params;
    let student = students.find((std) => std.id === Number(id));
    if (student) {
        return res.json(student);
    }
    res.status(404).json({ message: `Student Not Found.` })

})

// Request Query Parameters -> GET Method {Good Practice}


app.get("/products", (req, res) => {
  // console.log(req.url); if code in node js
  //   console.log(req.query);
// console.log(req.headers["token"]);

  const { name } = req.query;

  let result = [...products];

  if (name) {
    result = result.filter((p) =>
      p.name.toLowerCase().includes(name.toLowerCase()),
    );
    if (result.length) {
      return res.json(result);
    }
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(result);
});



// Request Body -> PUT, POST, PATCH Method {Good Practice}

app.post("/products", (req, res) => {
    // console.log(req.body);

    const {name, category, price } = req.body;
    let newId = products.length + 1;
    let newProduct = {
        id: newId,
        name, 
        category,
        price, 
        rating: 0
    }
    products.push(newProduct);
    res.status(201).json({
        data: newProduct,
        message: "Product Created Successfully"
    });
})

// Request Headers -> To Send MetaData 
// {on line 42}


app.listen(5050, () => {
    console.log("The Server Is Running on PORT:", 5050);
})