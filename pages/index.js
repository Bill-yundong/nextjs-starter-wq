import { useState } from 'react';
import Head from 'next/head';
import Product from '../components/Product';
import Navbar from '../components/Navbar';
import prisma from '../lib/prisma';

export default function Home({ products, categories }) {
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredProducts = activeCategory
    ? products.filter((p) => p.category_id === activeCategory)
    : products;

  return (
    <div>
      <Head>
        <title>ShopNext</title>
        <meta name="description" content="Shop from the hottest items" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar categories={categories} />

      <main className="pt-20 p-10 mx-auto max-w-4xl">
        <h1 className="text-6xl font-bold mb-4 text-center">ShopNext</h1>
        <p className="mb-10 text-xl text-center">
          Shop from the hottest items in the world
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              activeCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            全部
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-items-center gap-4">
          {filteredProducts.map((product) => (
            <Product product={product} key={product.id} />
          ))}
        </div>
      </main>

      <footer></footer>
    </div>
  );
}

export async function getStaticProps() {
  const data = await prisma.product.findMany({
    include: { category: true },
  });

  const products = data.map((product) => ({
    ...product,
    price: product.price.toString(),
  }));

  const categories = await prisma.category.findMany();

  return {
    props: { products, categories },
  };
}
