import axios from "axios";
import { Button } from "./ui/button";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface PaymentButtonProps {
  onPaymentSuccess: () => void;
}

export function PaymentButton({ onPaymentSuccess }: PaymentButtonProps) {
  const handlePayment = async () => {
    try {
      // 1️⃣ Create order from backend
      const { data } = await axios.post<{ orderId: string }>(
        "http://localhost:5000/create-order",
        { amount: 500 } // ₹500
      );

      // 2️⃣ Razorpay checkout options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // ✅ use VITE_ prefix
        amount: 500 * 100,
        currency: "INR",
        name: "Your Company",
        description: "Test Transaction",
        order_id: data.orderId,
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verify = await axios.post("http://localhost:5000/verify-payment", response);
            if (verify.data.success) {
              console.log("✅ Payment verified:", response);
              onPaymentSuccess(); // ✅ triggers success UI
            } else {
              alert("❌ Payment Verification Failed!");
            }
          } catch (err) {
            console.error("Verification error:", err);
            alert("Server verification failed!");
          }
        },
        theme: { color: "#3399cc" },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (err) {
      console.error("Payment error:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <Button
      onClick={handlePayment}
      className="w-full bg-accent hover:bg-accent/90 text-primary"
      size="lg"
    >
      Pay ₹500
    </Button>
  );
}
