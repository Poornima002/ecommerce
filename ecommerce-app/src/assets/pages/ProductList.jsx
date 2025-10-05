import React from "react"
import ProductCard from "../components/ProductCard"

const allProducts = [
  { id: 1, name: "Ceramic Vase", price: "₹499", image: "/assets/vase.jpg" },
  { id: 2, name: "Wall Clock", price: "₹1299", image: "/assets/clock.jpg" },
  { id: 3, name: "Plant Pot", price: "₹399", image: "/assets/plant.jpg" },
  { id: 4, name: "Lamp", price: "₹799", image: "/assets/lamp.jpg" },
]

export default function ProductList() {
  return (
    <div className="container mx-auto px-4 mt-10">
      <h2 className="text-3xl font-bold mb-8 text-center">All Products</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {allProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  )
}
