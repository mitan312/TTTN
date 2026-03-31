import express from "express";
import paypal from "@paypal/checkout-server-sdk";
import client from "../config/paypal.js";

const router = express.Router();

router.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    // 🔥 đổi VNĐ → USD
    const usd = (amount / 24000).toFixed(2);

    const request = new paypal.orders.OrdersCreateRequest();

    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: usd,
          },
        },
      ],
      application_context: {
        return_url: "http://localhost:3000/success",
        cancel_url: "http://localhost:3000/cancel",
      },
    });

    const order = await client.execute(request);

    const approveUrl = order.result.links.find(
      (link) => link.rel === "approve"
    );

    res.json({ url: approveUrl.href });

  } catch (err) {
    console.error("🔥 PayPal error:", err);
    res.status(500).json({ error: "PayPal error" });
  }
});

export default router;