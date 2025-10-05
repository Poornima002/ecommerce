import React from "react"
import { useParams } from "react-router-dom"

export default function ProductDetails() {
  const { id } = useParams()

  // For now, using dummy data
  const product = {
    id,
    name: "Handmade Wooden Vase",
    description: "This vase is crafted from natural wood, perfect for modern interiors.",
    price: "₹499",
    image: "/assets/vase.jpg"
  }

  return (
    <div className="container mx-auto px-4 mt-10 flex flex-col md:flex-row gap-8">
      <img src={product.image} alt={product.name} className="w-full md:w-1/2 rounded-lg shadow-lg object-cover" />
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-2xl font-semibold mb-4">{product.price}</p>
        <button className="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-700">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
