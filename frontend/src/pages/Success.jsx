import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/cartContext";

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const payerId = params.get("PayerID");

    console.log("Token:", token);
    console.log("PayerID:", payerId);

    const saveOrder = async () => {
      try {
        const cart = JSON.parse(localStorage.getItem("checkout_cart") || "[]");
        const info = JSON.parse(localStorage.getItem("checkout_info") || "{}");

        if (!token || !payerId) {
          console.log("❌ Thiếu token hoặc payerId");
          return;
        }

        if (cart.length === 0) {
          console.log("❌ Giỏ hàng trống");
          return;
        }

        const res = await fetch("http://localhost:5000/api/orders/paypal-success", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token,
            payerId,
            cart,
            info,
          }),
        });

        const data = await res.json();
        console.log("🔥 API response:", data);

        if (res.ok) {
          console.log("✅ Đã lưu đơn hàng");

          // 🔥 XÓA GIỎ HÀNG ĐÚNG CÁCH
          clearCart(); // xóa berrygold_cart
          localStorage.removeItem("checkout_cart");
          localStorage.removeItem("checkout_info");

          // 🔥 QUAN TRỌNG NHẤT (UPDATE UI)
          window.dispatchEvent(new Event("cartUpdated"));
        } else {
          console.error("❌ Lưu thất bại:", data);
        }

      } catch (err) {
        console.error("❌ Lỗi lưu đơn:", err);
      }
    };

    saveOrder();

    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [location, navigate, clearCart]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>🎉 Thanh toán thành công!</h2>
      <p>Cảm ơn bạn đã mua hàng ❤️</p>
    </div>
  );
}