import Navbar from './Navbar';

export default function Layout({ children, categories = [] }) {
  return (
    <>
      <Navbar categories={categories} />
      <div className="pt-16">{children}</div>
    </>
  );
}
