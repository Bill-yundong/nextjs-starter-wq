import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import prisma from '../../lib/prisma';

export default function ProductDetail({ product, categories }) {
  return (
    <div>
      <Head>
        <title>{product.name} - ShopNext</title>
        <meta name="description" content={product.description} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar categories={categories} />

      <main className="pt-20 p-10 mx-auto max-w-4xl">
        <Link href="/">
          <a className="text-blue-600 hover:underline mb-6 inline-block">
            &larr; 返回首页
          </a>
        </Link>
        <div className="flex flex-col md:flex-row gap-8 mt-4">
          <div className="flex-shrink-0">
            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={500}
              objectFit="cover"
              className="rounded-lg"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <p className="text-gray-600 text-lg mb-4">{product.description}</p>
            <p className="text-2xl font-semibold text-gray-900 mb-4">
              ${product.price}
            </p>
            <span className="inline-block bg-gray-200 rounded-full px-4 py-1 text-sm font-semibold text-gray-700 w-fit">
              {product.category.name}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}

export async function getStaticPaths() {
  const products = await prisma.product.findMany({ select: { id: true } });
  const paths = products.map((p) => ({ params: { id: String(p.id) } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(params.id) },
    include: { category: true },
  });

  const categories = await prisma.category.findMany();

  return {
    props: {
      product: { ...product, price: product.price.toString() },
      categories,
    },
  };
}
