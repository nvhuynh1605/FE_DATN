import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { message } from "antd";
import SuccessImage from "../../assets/images/success-img";
import FailureImage from "../../assets/images/failure-img";
import { executePaypalPayment } from "../../api/orderApi";
import { getUserId } from "../../utils/auth";
import { takePaymentInfo } from "../../utils/paypal";

const primaryButton =
  "text-center py-2.5 px-4 !bg-gradient-to-b from-[#003FA4] to-[#002868] !text-white text-base font-semibold rounded-lg";
const secondaryButton =
  "text-center py-2.5 px-4 !bg-gradient-to-b from-[#E00D25] to-[#950A19] !text-white text-base font-semibold rounded-lg";

function PaymentResult({ title, image, secondaryLink }) {
  return (
    <div className="flex flex-col items-center w-[1240px] mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-0 w-full xl:w-10/12 pt-5 sm:pt-20 sm:pb-40">
        <div className="flex flex-col gap-8 w-full sm:w-2/5 order-2 sm:order-1 text-center sm:text-left">
          <p className="text-3xl font-bold text-blue-900">{title}</p>
          <div className="flex flex-col gap-2.5 w-full">
            <Link to="/" className={primaryButton}>
              Trang chủ
            </Link>
            <Link to={secondaryLink.to} className={secondaryButton}>
              {secondaryLink.label}
            </Link>
          </div>
        </div>
        <div className="relative order-1">{image}</div>
      </div>
    </div>
  );
}

/**
 * PayPal redirect về: /payment-detail?type=success&paymentId=...&PayerID=...
 * Trang này gọi backend để xác nhận thanh toán và tạo đơn hàng.
 */
function PaymentDetail() {
  const [searchParams] = useSearchParams();
  const isSuccess = searchParams.get("type") === "success";
  const paymentId = searchParams.get("paymentId");
  const payerId = searchParams.get("PayerID");

  // Tránh gọi 2 lần (React StrictMode chạy effect 2 lần ở môi trường dev)
  const hasExecuted = useRef(false);

  useEffect(() => {
    if (!paymentId || !payerId || hasExecuted.current) return;
    hasExecuted.current = true;

    executePaypalPayment({ paymentId, PayerID: payerId, userId: getUserId(), ...takePaymentInfo() })
      .then(() => message.success("Thanh toán thành công!"))
      .catch((error) => console.error("Error executing payment:", error));
  }, [paymentId, payerId]);

  return isSuccess ? (
    <PaymentResult
      title="Thanh toán thành công"
      image={<SuccessImage />}
      secondaryLink={{ to: "/order-history", label: "Lịch sử mua hàng" }}
    />
  ) : (
    <PaymentResult
      title="Thanh toán thất bại"
      image={<FailureImage />}
      secondaryLink={{ to: "/cart", label: "Trở lại giỏ hàng" }}
    />
  );
}

export default PaymentDetail;
