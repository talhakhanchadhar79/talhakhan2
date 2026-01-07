"use client";

import Image from "next/image";

const shopItems = [
  {
    id: 1,
    name: "VIP Pass",
    price: 199,
    description: "VIP access, special commands & rewards",
    image: "/images/vip.webp", // ✅ FIXED
  },
  {
    id: 2,
    name: "x2 Cash",
    price: 99,
    description: "Earn double money from jobs",
    image: "/images/cash.png",
  },
  {
    id: 3,
    name: "Super Speed",
    price: 149,
    description: "Run faster than normal players",
    image: "/images/speed.png",
  },
];

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        🛒 Roblox Shop
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {shopItems.map((item) => (
          <div
            key={item.id}
            className="bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            {/* IMAGE (FIXED HEIGHT + PATH) */}
            <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden bg-gray-700">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-400 text-sm mt-2">
              {item.description}
            </p>

            <div className="flex items-center justify-between mt-6">
              <span className="text-green-400 font-bold">
                {item.price} Robux
              </span>
              <button className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700">
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
