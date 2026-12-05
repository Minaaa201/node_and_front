import { Router } from "express";
import OrderController from "../controllers/OrderController.js";
import auth from "../middleware/auth.js"; // Подключаем защиту

const router = Router();

// Заказ может создать только авторизованный пользователь
router.post("/", auth.authUser, OrderController.createOrder);

export default router;