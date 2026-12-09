import { Button, Form, Input, InputNumber, Modal, Radio, message } from "antd";
import { FaPaypal } from "react-icons/fa";
import AddressFields, { buildFullAddress } from "./AddressFields";
import { createOrder, createPaypalPayment } from "../../api/orderApi";
import { getErrorMessage } from "../../api/client";
import { ORDER_STATUS } from "../../constants/status";
import { getUserId } from "../../utils/auth";
import { savePaymentInfo, vndToUsd } from "../../utils/paypal";

const PAYMENT_METHOD = { COD: "cod", PAYPAL: "paypal" };

/** Bản sao thông tin sản phẩm lưu vào đơn hàng. */
const toOrderItem = (product, buyQuantity) => ({
  product_id: product._id,
  name: product.name,
  author: product.author,
  image_url: product.image_url,
  price: product.price,
  sale: product.sale,
  currentPrice: product.currentPrice,
  buyQuantity: Number(buyQuantity),
});

async function payWithPaypal(orderItems, shippingInfo) {
  // Lưu lại để /payment-detail dùng khi PayPal redirect về
  savePaymentInfo(shippingInfo);

  const { approvalUrl } = await createPaypalPayment(
    orderItems.map(({ product_id, name, currentPrice, buyQuantity }) => ({
      product_id,
      name,
      currentPrice: vndToUsd(currentPrice),
      buyQuantity,
    }))
  );
  if (!approvalUrl) throw new Error("Missing PayPal approvalUrl");

  window.location.href = approvalUrl;
}

/**
 * Modal nhập thông tin giao hàng và thanh toán. Hai cách dùng:
 *  - Mua ngay 1 sản phẩm:  <CheckoutModal product={product} />  (chọn số lượng trong modal)
 *  - Thanh toán giỏ hàng: <CheckoutModal cartItems={[{ ...product, buyQuantity }]} />
 */
function CheckoutModal({ open, onClose, product, cartItems, onOrderSuccess }) {
  const [form] = Form.useForm();
  const paymentMethod = Form.useWatch("paymentMethod", form);
  const isBuyNow = !cartItems;

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  const getOrderItems = (quantity) =>
    isBuyNow
      ? [toOrderItem(product, quantity)]
      : cartItems.map((item) => toOrderItem(item, item.buyQuantity));

  const handleSubmit = async (values) => {
    const orderItems = getOrderItems(values.quantity);
    const shippingInfo = {
      fullName: values.fullName,
      phoneNum: values.phoneNum,
      address: buildFullAddress(values),
      note: values.note,
    };

    try {
      if (values.paymentMethod === PAYMENT_METHOD.PAYPAL) {
        await payWithPaypal(orderItems, shippingInfo);
        return;
      }

      await createOrder({
        ...shippingInfo,
        products: orderItems,
        userId: getUserId(),
        status: ORDER_STATUS.PROCESSING,
      });
      message.success("Đặt hàng thành công!");
      handleClose();
      onOrderSuccess?.();
    } catch (error) {
      message.error(getErrorMessage(error, "Đã xảy ra lỗi khi tạo đơn hàng."));
    }
  };

  return (
    <Modal
      title="Thông Tin Thanh Toán"
      open={open}
      onCancel={handleClose}
      footer={null}
      width={700}
      forceRender
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ paymentMethod: PAYMENT_METHOD.COD }}
      >
        {isBuyNow && (
          <Form.Item
            name="quantity"
            label="Số Lượng"
            className="w-1/3"
            rules={[
              { required: true, message: "Vui lòng nhập số lượng!" },
              {
                type: "number",
                min: 1,
                max: product?.quantity,
                message: `Số lượng phải từ 1 đến ${product?.quantity} (còn trong kho)!`,
              },
            ]}
          >
            <InputNumber min={1} max={product?.quantity} className="!w-full" />
          </Form.Item>
        )}

        <div className="flex flex-row gap-4">
          <Form.Item
            name="fullName"
            label="Họ tên người nhận"
            rules={[{ required: true, message: "Vui lòng nhập họ tên!" }]}
            className="w-1/2"
          >
            <Input placeholder="Nhập họ tên" />
          </Form.Item>
          <Form.Item
            name="phoneNum"
            label="Số điện thoại"
            rules={[{ required: true, message: "Vui lòng nhập số điện thoại!" }]}
            className="w-1/2"
          >
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>
        </div>

        <AddressFields form={form} />

        <Form.Item name="note" label="Ghi Chú">
          <Input.TextArea placeholder="Nhập ghi chú (nếu có)" rows={3} />
        </Form.Item>

        <Form.Item name="paymentMethod" label="Phương Thức Thanh Toán">
          <Radio.Group>
            <Radio value={PAYMENT_METHOD.COD}>Thanh toán sau khi nhận hàng</Radio>
            <Radio value={PAYMENT_METHOD.PAYPAL}>Thanh toán bằng PayPal</Radio>
          </Radio.Group>
        </Form.Item>

        {paymentMethod === PAYMENT_METHOD.PAYPAL ? (
          <Button type="primary" htmlType="submit" block icon={<FaPaypal />}>
            Thanh toán bằng PayPal
          </Button>
        ) : (
          <Button htmlType="submit" block>
            Thanh toán sau khi nhận hàng
          </Button>
        )}
      </Form>
    </Modal>
  );
}

export default CheckoutModal;
