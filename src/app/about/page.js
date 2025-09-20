"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
         <Link href="/" className="text-gray-700 hover:text-yellow-600">
              Home
            </Link>
             {/* <Link href="#product" className="text-gray-700 hover:text-yellow-600">
              Product
            </Link> */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-10"
        >
          About Our Jewelry Collection

        </motion.h1>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16"
        >
          We craft timeless accessories designed to celebrate elegance and individuality. 
          From delicate <span className="font-semibold text-yellow-700">pendants</span> 
          to dazzling <span className="font-semibold text-yellow-700">rings</span> 
          and sophisticated <span className="font-semibold text-yellow-700">wrist watches</span>, 
          our pieces are made with precision, care, and passion.
        </motion.p>

        {/* Categories */}
        <div className="space-y-20">
          {/* Pendants */}
          <motion.div
            className="flex flex-col md:flex-row items-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="md:w-1/2">
              <Image
                src="/image/pen3.jpg"
                alt="Gold Pendant"
                width={600}
                height={400}
                className="rounded-2xl shadow-lg object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Pendants</h2>
              <p className="text-gray-600 leading-relaxed">
                Our pendants blend simplicity and elegance. Whether you choose a classic 
                teardrop, a sparkling gemstone, or a modern bar design, each pendant is 
                carefully crafted to add a graceful touch to any outfit.
              </p>
            </div>
          </motion.div>

          {/* Rings */}
          <motion.div
            className="flex flex-col-reverse md:flex-row items-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Rings</h2>
              <p className="text-gray-600 leading-relaxed">
                Our rings are designed to symbolize love, strength, and individuality. 
                From minimalist gold bands to statement gemstone designs, they’re 
                perfect for celebrating life’s special moments.
              </p>
            </div>
            <div className="md:w-1/2">
              <Image
                src="/image/rin5.jpg"
                alt="Gold Rings"
                width={600}
                height={200}
                className="rounded-2xl shadow-lg object-cover"
              />
            </div>
          </motion.div>

          {/* Watches */}
          <motion.div
            className="flex flex-col md:flex-row items-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="md:w-1/2">
              <Image
                src="/image/wr4.jpg"
                alt="Luxury Wrist Watch"
                width={400}
                height={100}
                className="rounded-2xl shadow-lg object-cover"
              />
            </div>
            <div className="md:w-1/2 ">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Wrist Watches</h2>
              <p className="text-gray-600 leading-relaxed">
                Our wrist watches merge precision and style. Featuring luxurious gold 
                finishes, elegant dials, and reliable movements, each watch is built 
                to keep you punctual while elevating your look.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
