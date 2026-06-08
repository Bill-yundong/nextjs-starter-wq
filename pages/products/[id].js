import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../../components/Layout';
import prisma from '../../lib/prisma';

export default function ProductDetail({ product, categories }) {
  if (!product) {
    return (
      <Layout categories={categories}>
        <div className="p-10 mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold">商品未找到</h1>
          <Link href="/">
            <a className="text-blue-600 hover:underline mt-4 inline-block">
              ← 返回首页
            </a>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout categories={categories}>
      <Head>
        <title>{product.name} - HotShop</title>
        <meta name="description" content={product.description} />
      </Head>

      <main className="p-10 mx-auto max-w-4xl">
        <Link href="/">
          <a className="text-blue-600 hover:underline mb-6 inline-block">
            ← 返回首页
          </a>
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden md:flex">
          {/* 商品大图 */}
          <div className="md:w-1/2 flex items-center justify-center bg-gray-50 p-6">
            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={500}
              objectFit="contain"
              className="rounded"
            />
          </div>

          {/* 商品信息 */}
          <div className="md:w-1/2 p-8 flex flex-col justify-center">
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mb-4 w-fit">
              {product.category?.name || '未分类'}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              {product.description}
            </p>
            <p className="text-3xl font-bold text-gray-900">
              ${product.price}
            </p>
          </div>
        </div>
      </main>
    </Layout>
  );
}

export async function getStaticPaths() {
  const products = await prisma.product.findMany({
    select: { id: true },
  });

  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const product = await prisma.product.findUnique({
    where: { id: Number(params.id) },
    include: { category: true },
  });

  const categories = await prisma.category.findMany();

  if (!product) {
    return { notFound: true };
  }

  return {
    props: {
      product: {
        ...product,
        price: product.price.toString(),
      },
      categories,
    },
  };
}
