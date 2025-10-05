import React from "react"
import { Link } from "react-router-dom"

export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-transform">
      <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-gray-500">{product.price}</p>
        <Link to={`/product/${product.id}`}>
          <button className="mt-3 bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700">
            View Details
          </button>
        </Link>
      </div>
    </div>
  )
}
