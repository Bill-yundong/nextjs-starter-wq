import Link from 'next/link';

export default function Navbar({ categories = [] }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="mx-auto max-w-4xl flex items-center justify-between px-6 py-3">
        <Link href="/">
          <a className="text-xl font-bold text-gray-900 hover:text-blue-600 transition">
            🔥 HotShop
          </a>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/">
            <a className="text-gray-700 hover:text-blue-600 font-medium transition">
              首页
            </a>
          </Link>
          {categories.map((cat) => (
            <Link key={cat.id} href={`/?category=${cat.id}`}>
              <a className="text-gray-700 hover:text-blue-600 font-medium transition">
                {cat.name}
              </a>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
