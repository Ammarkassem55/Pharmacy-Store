import { useContext } from "react";
import { CartContext } from "../../Context/Cart.context.jsx";
import Loading from "../../components/Loading/Loading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const { cart, deleteFromCart, removeFromCart, addToCart } =
    useContext(CartContext);
  const navigate = useNavigate();

  const subTotal = cart.reduce((acc, item) => {
    return acc + Number(item.price) * item.quantity;
  }, 0);

  const tax = subTotal * 0.14;
  const shipping = 50; // أو 0 لو مجاني
  const total = subTotal + tax + shipping;

  if (!cart) {
    return <Loading />;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-blue-500 ">Shopping Cart</h1>
      <p className="text-2xl font-semibold text-blue-500 mb-4">
        Total: ${total.toFixed(2)}
      </p>
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="text-6xl mb-4">🛒</div>

          <h2 className="text-2xl font-bold text-gray-700">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Looks like you haven't added anything yet
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-6 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition cursor-pointer"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border p-3 rounded-lg mb-3"
          >
            <img
              src={item.image || item.images?.[0]}
              alt=""
              className="w-20 h-20 object-contain"
            />
            <div>
              <h3 className="text-lg">{item.title}</h3>
              <p className="text-blue-500 font-semibold">${item.price}</p>
              <div className="flex items-center gap-2 mt-2">
                {/* - button */}
                <button
                  onClick={() => removeFromCart(item)}
                  className="bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-300 cursor-pointer text-white"
                >
                  -
                </button>

                {/* quantity */}
                <span className="font-semibold">{item.quantity}</span>

                {/* + button */}
                <button
                  onClick={() => addToCart(item)}
                  className="bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-300 cursor-pointer text-white"
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={() => deleteFromCart(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded-lg cursor-pointer ml-auto hover:bg-red-600"
            >
              <FontAwesomeIcon icon={faTrash} />
              remove
            </button>
          </div>
        ))
      )}
      <div className="mt-6 border-t pt-4 space-y-2 text-lg">
        <p className="text-xl font-semibold">
          Subtotal: ${subTotal.toFixed(2)}
        </p>
        <p>Shipping: ${shipping.toFixed(2)}</p>
      </div>
    </div>
  );
}
