import React from "react"

export default function Checkout() {
  return (
    <div className="container mx-auto px-4 mt-10 max-w-xl">
      <h2 className="text-3xl font-bold mb-6 text-center">Checkout</h2>
      <form className="bg-white p-6 shadow-lg rounded-lg space-y-4">
        <input type="text" placeholder="Full Name" className="w-full border p-3 rounded-md" />
        <input type="email" placeholder="Email Address" className="w-full border p-3 rounded-md" />
        <input type="text" placeholder="Shipping Address" className="w-full border p-3 rounded-md" />
        <input type="text" placeholder="Phone Number" className="w-full border p-3 rounded-md" />
        <button className="w-full bg-gray-900 text-white py-3 rounded-md hover:bg-gray-700">
          Place Order
        </button>
      </form>
    </div>
  )
}
