import Order from "../models/Order.js";

class OrderController {
  async createOrder(req, res) {
    try {
      const { items } = req.body;
      const userId = req.user._id; // Берем ID пользователя из middleware auth

      if (!items || items.length === 0) {
        return res.status(400).json({ message: "Корзина пуста" });
      }

      // Считаем общую сумму на сервере (для безопасности)
      let totalPrice = 0;
      const orderItems = items.map(item => {
        totalPrice += item.price * item.qty;
        return {
          product: item._id,
          title: item.title,
          price: item.price,
          qty: item.qty
        };
      });

      const order = await Order.create({
        user: userId,
        items: orderItems,
        totalPrice
      });

      res.status(201).json({ message: "Заказ успешно создан", order });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при создании заказа: " + err });
    }
  }
}

export default new OrderController();