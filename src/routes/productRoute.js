import { Router } from "express";
import ProductControllers from "../controllers/productControllers.js"; 

const router = Router();

router.post("/create", ProductControllers.CreateProduct);
router.get("/", ProductControllers.getAll); // 👈 оставляем только это

export default router;