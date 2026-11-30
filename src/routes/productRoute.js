import { Router } from "express";
import ProductControllers from "../controllers/ProductControllers.js";


const router = Router();

router.post("/create" , ProductControllers.CreateProduct )
router.get("/", ProductControllers.getAllProducts); // 👈 ВОТ ЭТА НОВАЯ СТРОКА

export default router;