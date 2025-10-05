import React from "react"
import Banner from "../components/Banner"
import ProductCard from "../components/ProductCard"

const products = [
  { id: 1, name: "Wooden Vase", price: "₹499", image: "/assets/vase.jpg" },
  { id: 2, name: "Wall Frame", price: "₹899", image: "/assets/frame.jpg" },
  { id: 3, name: "Candle Set", price: "₹299", image: "/assets/candle.jpg" },
]

export default function Home() {
  return (
    <div>
      <Banner />
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Popular Picks</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
