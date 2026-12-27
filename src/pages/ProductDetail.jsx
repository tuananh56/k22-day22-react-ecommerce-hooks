
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const response = await fetch(
          `https://dummyjson.com/products/${productId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Không tìm thấy sản phẩm.");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Không thể tải sản phẩm.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => controller.abort();
  }, [productId]);

  if (loading) {
    return <p className="py-20 text-center">Đang tải chi tiết sản phẩm...</p>;
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!product) {
    return <p>Không có dữ liệu sản phẩm.</p>;
  }

  return (
    <section className="gap-8 grid md:grid-cols-2">
      <div className="bg-white p-6 rounded-xl">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="mx-auto w-full max-h-96 object-contain"
        />
      </div>

      <div>
        <p className="mb-2 text-gray-500">{product.category}</p>

        <h1 className="mb-4 font-bold text-gray-900 text-3xl">
          {product.title}
        </h1>

        <p className="mb-4 font-bold text-blue-600 text-2xl">
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(product.price)}
        </p>

        <p className="mb-6 text-gray-600">
          {product.description}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium text-white"
        >
          Thêm vào giỏ hàng
        </button>
      </div>
    </section>
  );
};

export default ProductDetail;
