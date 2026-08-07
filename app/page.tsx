import Galeria from "./components/Galeria";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Servicios from "./components/Servicios";
import Categorias from "./components/Categorias";
import Productos from "./components/Productos";
import Footer from "./components/Footer";
import Whatsapp from "./components/Whatsapp";


export default function Home() {

  return (

    <main className="min-h-screen bg-white">


      <Navbar />


      <Hero />


      <Servicios />


      <Categorias />


      <Productos />

      <Galeria />

      <Footer />


      <Whatsapp />


    </main>

  );

}