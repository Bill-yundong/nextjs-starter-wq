import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import Product from '../components/Product';
import prisma from '../lib/prisma';

export default function Home({ products, categories }) {
  const router = useRouter();
  const selectedCategory = router.query.category
    ? Number(router.query.category)
    : null;

  const handleCategoryClick = (categoryId) => {
    if (categoryId === null) {
      router.push('/', undefined, { shallow: true });
    } else {
      router.push(`/?category=${categoryId}`, undefined, { shallow: true });
    }
  };

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category_id === selectedCategory)
    : products;

  return (
    <Layout categories={categories}>
      <Head>
        <title>HotShop - 精选好物</title>
        <meta name="description" content="Shop from the hottest items" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="p-10 mx-auto max-w-4xl">
        <h1 className="text-6xl font-bold mb-4 text-center">Next.js Starter</h1>
        <p className="mb-8 text-xl text-center">
          🔥 Shop from the hottest items in the world 🔥
        </p>

        {/* 分类标签栏 */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => handleCategoryClick(null)}
            className={`px-4 py-2 rounded-full font-medium transition ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            全部
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* 商品列表 */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-items-center gap-4">
          {filteredProducts.map((product) => (
            <Product product={product} key={product.id} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 mt-10 text-lg">
            该分类暂无商品
          </p>
        )}
      </main>

      <footer></footer>
    </Layout>
  );
}

export async function getStaticProps() {
  const data = await prisma.product.findMany({
    include: { category: true },
  });

  const categories = await prisma.category.findMany();

  const products = data.map((product) => ({
    ...product,
    price: product.price.toString(),
  }));

  return {
    props: {
      products,
      categories,
    },
  };
}
