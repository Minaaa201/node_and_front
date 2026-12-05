import express from "express"
import path from "path"
import fileUpload from "express-fileupload"
import { fileURLToPath } from "url";

import connectDB from "./src/config/db.js"


import productRoutes from "./src/routes/productRoute.js" 
import userRoutes from "./src/routes/userRoute.js"

import orderRoutes from "./src/routes/orderRoute.js";




const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

const app = express()

connectDB()

app.use("/api/order", orderRoutes);
app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))

// Сначала раздаем статику (фронтенд)
app.use(express.static("frontend"));

// Потом API
app.use("/api/product" , productRoutes)
app.use("/api/user" , userRoutes)

// 👇 Вернул порт 6000
const PORT = 6001

app.listen(PORT, ()=>{
    console.log("Сервер успешно запущен на порту: " + PORT);
})