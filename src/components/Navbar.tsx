interface NavbarProps {
  title: string;
}
function Navbar({ title }: NavbarProps) {
  return (
    <header className="bg-navy text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold">{title}</h1>
      <nav className="flex gap-6 text-sm">
        <a href="#destinations" className="hover:text-sky">
          الوجهات
        </a>
        <a href="#before-travel" className="hover:text-sky">
          قبل السفر
        </a>
        <a href="#checklist" className="hover:text-sky">
          قائمة التجهيز
        </a>
      </nav>
    </header>
  );
}

export default Navbar;