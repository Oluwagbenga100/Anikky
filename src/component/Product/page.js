"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";


// ---------- PRODUCT DATA ----------
const pendants = [
  { name: "Classic Gold Pendant", img: "/image/pen1.jpg", desc: "Elegant gold pendant with a smooth finish.", price: "$65" },
  { name: "Heart-Shaped Pendant", img: "/image/pen2.jpg", desc: "Romantic heart pendant with crystal detail.", price: "$72" },
  { name: "Minimal Circle Pendant", img: "/image/pen3.jpg", desc: "Simple circle pendant for everyday style.", price: "$58" },
  { name: "Gemstone Drop Pendant", img: "/image/pen4.jpg", desc: "Gold chain with a colorful gemstone drop.", price: "$80" },
  { name: "Starburst Pendant", img: "/image/pen5.jpg", desc: "Radiant starburst pendant with cubic zirconia.", price: "$77" },
  { name: "Rose Pendant", img: "/image/pen6.jpg", desc: "Floral pendant crafted in 18K gold.", price: "$88" },
  { name: "Bar Pendant Necklace", img: "/image/pen7.jpg", desc: "Modern bar pendant for a sleek look.", price: "$62" },
  { name: "Infinity Pendant", img: "/image/pen8.jpg", desc: "Symbol of everlasting love in polished gold.", price: "$70" },
  { name: "Teardrop Pendant", img: "/image/pen9.jpg", desc: "Timeless teardrop pendant with smooth finish.", price: "$75" },
];

const rings = [
  { name: "Classic Band", img: "/image/rin.jpg", desc: "Timeless gold band for everyday wear.", price: "$55" },
  { name: "Diamond Solitaire", img: "/image/rin2.jpg", desc: "Elegant ring with a sparkling solitaire.", price: "$120" },
  { name: "Infinity Ring", img: "/image/rin3.jpg", desc: "Symbolic infinity design in gold.", price: "$80" },
  { name: "Vintage Filigree", img: "/image/rin4.jpg", desc: "Antique-inspired filigree ring.", price: "$95" },
  { name: "Rose Gold Band", img: "/image/rin5.jpg", desc: "Warm rose gold classic band.", price: "$60" },
  { name: "Pearl Accent Ring", img: "/image/rin6.jpg", desc: "Ring with a delicate pearl accent.", price: "$85" },
  { name: "Chevron Ring", img: "/image/rin7.jpg", desc: "Trendy chevron design.", price: "$45" },
  { name: "Double Band", img: "/image/rin8.jpg", desc: "Modern double-band gold ring.", price: "$68" },
  { name: "Emerald Halo", img: "/image/rin9.jpg", desc: "Emerald stone surrounded by tiny diamonds.", price: "$150" },
];

const watches = [
  { name: "Classic Gold Watch", img: "/image/sw1.jpg", desc: "Sophisticated gold wristwatch.", price: "$180" },
  { name: "Leather Strap Watch", img: "/image/sw2.jpg", desc: "Brown leather strap with gold case.", price: "$140" },
  { name: "Minimalist Dial Watch", img: "/image/sw3.jpg", desc: "Clean dial for a modern look.", price: "$130" },
  { name: "Chronograph Watch", img: "/image/wr4.jpg", desc: "Sporty chronograph gold watch.", price: "$220" },
  { name: "Rose Gold Watch", img: "/image/wr5.jpg", desc: "Elegant rose gold wristwatch.", price: "$170" },
  { name: "Mesh Strap Watch", img: "/image/wr6.jpg", desc: "Sleek mesh strap design.", price: "$155" },
  { name: "Diamond Accent Watch", img: "/image/wr7.jpg", desc: "Dial with diamond details.", price: "$250" },
  { name: "Vintage Pocket Watch", img: "/image/wr8.jpg", desc: "Old-world charm pocket watch.", price: "$200" },
  { name: "Luxury Gold Watch", img: "/image/wr9.jpg", desc: "Premium timepiece in 18K gold.", price: "$350" },
];

const sections = [
  { title: "Pendants", products: pendants },
  { title: "Rings", products: rings },
  { title: "Wrist Watches", products: watches },
];

// ---------------- CARD ----------------
function ProductCard({ item }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col w-72 flex-shrink-0">
      <div className="relative w-full h-56 mb-4">
        <Image src={item.img} alt={item.name} fill className="object-cover rounded-xl" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
      <p className="text-gray-600 text-sm mt-1 flex-grow">{item.desc}</p>
      <p className="text-yellow-600 font-bold text-lg mt-3">{item.price}</p>
      <button
        onClick={() => addToCart(item)}
        className="mt-4 bg-yellow-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-yellow-600"
      >
        Add to Cart
      </button>
    </div>
  );
}

// ---------------- SLIDER ----------------
function ProductSlider({ section }) {
  const [offset, setOffset] = useState(0);
  const cardWidth = 288;
  const gap = 24;
  const totalWidth = section.products.length * (cardWidth + gap);
  const visibleWidth = 3 * (cardWidth + gap);
  const maxOffset = Math.min(0, visibleWidth - totalWidth);

  const handleLeft = () => setOffset((p) => Math.min(p + cardWidth + gap, 0));
  const handleRight = () => setOffset((p) => Math.max(p - (cardWidth + gap), maxOffset));

  useEffect(() => {
    const id = setInterval(() => {
      setOffset((prev) => (prev <= maxOffset ? 0 : prev - (cardWidth + gap)));
    }, 3000);
    return () => clearInterval(id);
  }, [maxOffset]);

  return (
    <div className="mb-16 relative">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">{section.title}</h2>

      <div className="relative group">
        <button
          onClick={handleLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-yellow-500 text-white p-3 rounded-full shadow hover:bg-yellow-600 z-10 opacity-0 group-hover:opacity-100 transition"
        >
          ◀
        </button>
        <button
          onClick={handleRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-yellow-500 text-white p-3 rounded-full shadow hover:bg-yellow-600 z-10 opacity-0 group-hover:opacity-100 transition"
        >
          ▶
        </button>

        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: offset }}
            transition={{ type: "spring", stiffness: 70, damping: 20 }}
          >
            {section.products.map((item, idx) => (
              <ProductCard key={idx} item={item} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ---------------- PAGE ----------------
export default function ProductsPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <main id="product"></main>
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Our Products
        </h1>

        {sections.map((section, i) => (
          <ProductSlider key={i} section={section} />
        ))}
      </div>
    </div>
  );
}