export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">

      <div>
        <img
          src="/logo.png"
          alt="MNG Grabados Laser"
          className="w-44 h-auto"
        />
      </div>


      <div className="hidden md:flex gap-8 text-[#14532D] font-semibold">

        <a href="#" className="hover:underline">
          Inicio
        </a>

        <a href="#servicios" className="hover:underline">
          Servicios
        </a>

        <a href="#productos" className="hover:underline">
          Productos
        </a>

        <a href="#contacto" className="hover:underline">
          Contacto
        </a>

      </div>


      <a
        href="https://wa.me/3442663411"
        target="_blank"
        className="bg-[#14532D] text-white px-5 py-2 rounded-lg"
      >
        WhatsApp
      </a>


    </nav>
  );
}