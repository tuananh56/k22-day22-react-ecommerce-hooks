
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard";

const API_URL = "https://dummyjson.com/products";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State quản lý dữ liệu API
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Lấy dữ liệu tìm kiếm từ URL
  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "all";

  // Gọi API bằng useEffect
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Không thể tải danh sách sản phẩm.");
        }

        const data = await response.json();

        setProducts(data.products || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Đã xảy ra lỗi khi tải sản phẩm.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    // Hủy request khi component unmount
    return () => {
      controller.abort();
    };
  }, [retryCount]);

  // Tìm kiếm và lọc sản phẩm
  const filteredProducts = products.filter((product) => {
    const matchKeyword = product.title
      .toLowerCase()
      .includes(keyword.trim().toLowerCase());

    const matchCategory =
      category === "all" || product.category === category;

    return matchKeyword && matchCategory;
  });

  // Lấy danh sách danh mục từ API
  const categories = [...new Set(products.map((product) => product.category))];

  // Cập nhật từ khóa trên URL
  const handleSearch = (value) => {
    const newParams = new URLSearchParams(searchParams);

    if (value.trim()) {
      newParams.set("keyword", value);
    } else {
      newParams.delete("keyword");
    }

    setSearchParams(newParams);
  };

  // Cập nhật danh mục trên URL
  const handleCategory = (value) => {
    const newParams = new URLSearchParams(searchParams);

    if (value === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", value);
    }

    setSearchParams(newParams);
  };

  // Trạng thái loading
  if (loading) {
    return (
      <div className="py-20 text-center">
        <p className="font-medium text-gray-600 text-lg">
          Đang tải sản phẩm...
        </p>
      </div>
    );
  }

  // Trạng thái lỗi
  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="mb-4 text-red-600">{error}</p>

        <button
          onClick={() => setRetryCount((prev) => prev + 1)}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white"
        >
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <section>
      <h1 className="mb-2 font-bold text-gray-900 text-3xl">
        Sản phẩm
      </h1>

      <p className="mb-6 text-gray-500">
        Khám phá các sản phẩm của MyShop.
      </p>

      {/* Tìm kiếm và lọc */}
      <div className="flex md:flex-row flex-col gap-4 mb-8">
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={keyword}
          onChange={(e) => handleSearch(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={category}
          onChange={(e) => handleCategory(e.target.value)}
          className="bg-white px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Tất cả danh mục</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Kết quả */}
      <p className="mb-5 text-gray-500">
        Tìm thấy {filteredProducts.length} sản phẩm
      </p>

      {filteredProducts.length > 0 ? (
        <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={{
                ...product,
                name: product.title,
                image: product.thumbnail,
              }}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white p-10 rounded-xl text-center">
          <h2 className="font-semibold text-gray-700 text-xl">
            Không tìm thấy sản phẩm phù hợp
          </h2>

          <p className="mt-2 text-gray-500">
            Hãy thử từ khóa hoặc danh mục khác.
          </p>
        </div>
      )}
    </section>
  );
};

export default Products;
