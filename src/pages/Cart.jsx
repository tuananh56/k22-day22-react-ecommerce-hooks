
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cartItems,
    totalQuantity,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  // Giỏ hàng trống
  if (cartItems.length === 0) {
    return (
      <div className="bg-white p-10 rounded-xl text-center">
        <h1 className="mb-3 font-bold text-2xl">
          Giỏ hàng của bạn đang trống
        </h1>

        <p className="text-gray-500">
          Hãy chọn sản phẩm để thêm vào giỏ hàng.
        </p>
      </div>
    );
  }

  return (
    <section>
      <h1 className="mb-6 font-bold text-3xl">
        Giỏ hàng
      </h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex sm:flex-row flex-col justify-between items-center gap-4 bg-white shadow-sm p-4 rounded-xl"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="bg-gray-100 rounded-lg w-24 h-24 object-contain"
              />

              <div>
                <h2 className="font-semibold text-gray-800">
                  {item.title}
                </h2>

                <p className="mt-2 text-blue-600">
                  {formatPrice(item.price)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decreaseQuantity(item.id)}
                disabled={item.quantity <= 1}
                className="bg-gray-100 disabled:opacity-40 px-3 py-1 rounded"
              >
                -
              </button>

              <span className="font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="bg-gray-100 px-3 py-1 rounded"
              >
                +
              </button>
            </div>

            <div className="text-right">
              <p className="font-semibold">
                {formatPrice(item.price * item.quantity)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="mt-2 text-red-500 hover:text-red-700"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Tổng kết giỏ hàng */}
      <div className="bg-white shadow-sm mt-6 p-6 rounded-xl">
        <div className="flex justify-between mb-3">
          <span>Tổng số lượng:</span>
          <strong>{totalQuantity}</strong>
        </div>

        <div className="flex justify-between font-bold text-xl">
          <span>Tổng tiền:</span>
          <span className="text-blue-600">
            {formatPrice(totalPrice)}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Cart;
