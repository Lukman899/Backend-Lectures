
import { createRequire } from "node:module"

const require = createRequire(import.meta.url)

// ------------CJS module-----------
// const Product = require("./product.cjs");
// // const {createProduct , updateProduct} = require("./product")
// const {createUser,updateUser} = require("./user.cjs")

// Product.createProduct()
// Product.updateProduct()


// ----------ES module----------------

import chat, { deleteChat, readMsg } from "./chat.js";

nishant.chat();

// console.log(__dirname);
// console.log(__filename);

console.log(import.meta.dirname);
console.log(import.meta.filename);