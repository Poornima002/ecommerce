import React from "react"
import { Link } from "react-router-dom"

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          HomeDecor
        </Link>
        <nav className="space-x-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/products" className="hover:text-blue-600">ProductList</Link>
          <Link to="/cart" className="hover:text-blue-600">Cart</Link>
          <Link to="/checkout" className="hover:text-blue-600">Checkout</Link>
        </nav>
      </div>
    </header>
  )
}
