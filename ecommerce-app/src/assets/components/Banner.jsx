import React from "react"

export default function Banner() {
  return (
    <section className="bg-[url('/assets/images/banner.png')] bg-cover bg-center h-[60vh] flex flex-col justify-center items-center text-white text-center">
      <h1 className="text-5xl font-bold drop-shadow-lg">Beautify Your Home</h1>
      <p className="mt-3 text-lg max-w-md">
        Explore handcrafted decor items that add elegance and warmth.
      </p>
      <button className="mt-6 bg-white text-gray-800 px-6 py-3 rounded-full font-semibold hover:bg-gray-100">
        Shop Now
      </button>
    </section>
  )
}
