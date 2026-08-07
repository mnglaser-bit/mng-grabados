export default function Galeria() {

  const trabajos = [
    {
      imagen: "/galeria/trabajo1.jpg",
      titulo: "Mates personalizados"
    },
    {
      imagen: "/galeria/trabajo2.jpg",
      titulo: "Llaveros grabados"
    },
    {
      imagen: "/galeria/trabajo3.jpg",
      titulo: "Regalos empresariales"
    },
    {
      imagen: "/galeria/trabajo4.jpg",
      titulo: "Indumentaria personalizada"
    }
  ];


  return (

    <section className="bg-white px-6 md:px-12 py-16">


      <div className="max-w-7xl mx-auto">


        <h2 className="text-4xl font-bold text-[#14532D] text-center">
          Trabajos realizados
        </h2>


        <p className="text-black text-center mt-4 text-lg">
          Algunos de nuestros trabajos personalizados
        </p>



        <div className="grid md:grid-cols-4 gap-6 mt-12">


          {trabajos.map((trabajo, index) => (

            <div
              key={index}
              className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition bg-[#f8f3e8]"
            >


              <img
                src={trabajo.imagen}
                alt={trabajo.titulo}
                className="w-full h-60 object-cover"
              />


              <h3 className="text-center text-[#14532D] font-bold p-4">
                {trabajo.titulo}
              </h3>


            </div>

          ))}


        </div>


      </div>


    </section>

  );

}