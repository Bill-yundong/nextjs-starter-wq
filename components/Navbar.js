import Link from 'next/link';

export default function Navbar({ categories = [] }) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/">
          <a className="text-xl font-bold text-gray-900 hover:text-blue-600">
            ShopNext
          </a>
        </Link>
        <div className="flex items-center space-x-6">
          <Link href="/">
            <a className="text-gray-700 hover:text-blue-600 font-medium">
              首页
            </a>
          </Link>
          <div className="relative group">
            <button className="text-gray-700 hover:text-blue-600 font-medium">
              分类
            </button>
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              {categories.map((cat) => (
                <Link href={`/?category=${cat.id}`} key={cat.id}>
                  <a className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    {cat.name}
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
