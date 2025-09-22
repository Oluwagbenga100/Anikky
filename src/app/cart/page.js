"use client";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  const getTotal = () =>
    cart.reduce((sum, item) => {
      const price = typeof item.price === "number"
        ? item.price
        : parseFloat(String(item.price).replace("$", ""));
      return sum + (isNaN(price) ? 0 : price) * item.quantity;
    }, 0);

  const handleWhatsAppOrder = () => {
    const number = "+2347014877670";
    const items = cart
      .map(
        (item) =>
          `${item.name} x${item.quantity} - $${(
            item.price * item.quantity
          ).toFixed(2)}`
      )
      .join("%0A");
    const total = getTotal().toFixed(2);
    const message = `Hello! I'd like to order:%0A${items}%0A%0ATotal: $${total}`;
    window.open(`https://wa.me/${number}?text=${message}`, "_blank");
  };

  return (
    <div className="max-w-4xl mx-auto mt-28 p-4">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white shadow rounded-lg p-4"
              >
                <div className="flex items-center space-x-4">
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={60}
                    height={60}
                    className="rounded"
                  />
                  <div>
                    <h3 className="font-semibold text-yellow-600">
                      {item.name}
                    </h3>
                    <p className="text-yellow-600 font-bold">
                      N{item.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => decreaseQty(index)}
                    className="px-3 py-1 bg-yellow-200 text-yellow-800 font-bold rounded hover:bg-yellow-300"
                  >
                    –
                  </button>
                  <span className="font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => increaseQty(index)}
                    className="px-3 py-1 bg-yellow-500 text-white font-bold rounded hover:bg-yellow-600"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(index)}
                  className="text-red-600 hover:underline ml-4"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-between items-center">
            <h2 className="text-xl font-bold">
              Total:{" "}
              <span className="text-yellow-600">
                N{getTotal().toFixed(2)}
              </span>
            </h2>
            <button
              onClick={handleWhatsAppOrder}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Order via WhatsApp
            </button>
          </div>
        </>
      )}
    </div>
  );
}
