import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faOpencart } from "@fortawesome/free-brands-svg-icons";
import Loading from "../../components/Loading/Loading";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../Context/Cart.context.jsx";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/products");
        setProducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-blue-400">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full flex justify-center items-center h-64">
            <Loading />
          </div>
        ) : (
          products.map((product) => {
            const item = cart.find((item) => item.id === product.id);
            const count = item ? item.quantity : 0;
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition duration-300"
              >
                <Link to={`/products/${product.id}`}>
                  <div className="h-48 flex items-center justify-center">
                    <img
                      src={product.images}
                      alt={product.title}
                      className="h-full object-contain"
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-bold line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-gray-500 mt-2 text-sm line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </Link>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-blue-600 font-bold text-lg">
                    ${product.price}
                  </span>
                  {count === 0 ? (
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-blue-500 text-white px-3 py-1 rounded-lg cursor-pointer"
                    >
                      Add to Cart
                      <FontAwesomeIcon
                        icon={faOpencart}
                        className="ml-2 text-xl"
                      />
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 px-3 py-1 rounded-lg cursor-pointer">
                      <button
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg cursor-pointer"
                        onClick={() => removeFromCart(product)}
                      >
                        -
                      </button>

                      <span className="font-semibold">{count}</span>

                      <button
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg cursor-pointer"
                        onClick={() => addToCart(product)}
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
