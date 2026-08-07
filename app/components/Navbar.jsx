export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-6 md:px-8 py-3 flex justify-between items-center sticky top-0 z-50">

      {/* Logo */}
      <div className="flex items-center">
        <img
          src="/galeria/logo.png"
          alt="MNG Grabados Laser"
          className="w-64 h-auto"
        />
      </div>


      {/* Menú */}
      <div className="hidden md:flex gap-8 text-[#14532D] font-semibold">

        <a href="#" className="hover:text-[#166534] transition">
          Inicio
        </a>

        <a href="#servicios" className="hover:text-[#166534] transition">
          Servicios
        </a>

        <a href="#productos" className="hover:text-[#166534] transition">
          Productos
        </a>

        <a href="#contacto" className="hover:text-[#166534] transition">
          Contacto
        </a>

      </div>


      {/* WhatsApp */}
      <a
        href="https://wa.me/3442663411"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#14532D] text-white px-5 py-2 rounded-lg hover:bg-[#166534] transition font-semibold"
      >
        WhatsApp
      </a>


    </nav>
  );
}