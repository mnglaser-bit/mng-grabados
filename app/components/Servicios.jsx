export default function Servicios() {

  const servicios = [
    {
      titulo: "Grabado láser",
      descripcion:
        "Personalizamos mates, madera, cuero, metal y diferentes materiales con terminaciones profesionales."
    },
    {
      titulo: "Corte láser",
      descripcion:
        "Diseños personalizados, piezas únicas y trabajos especiales para empresas y particulares."
    },
    {
      titulo: "Sublimación",
      descripcion:
        "Productos personalizados con imágenes, logos y diseños exclusivos."
    },
    {
      titulo: "Indumentaria estampada",
      descripcion:
        "Remeras, buzos y prendas personalizadas para eventos, empresas y emprendimientos."
    },
    {
      titulo: "Regalos empresariales",
      descripcion:
        "Productos personalizados con identidad de marca para clientes y equipos de trabajo."
    },
    {
      titulo: "Souvenirs personalizados",
      descripcion:
        "Detalles únicos para cumpleaños, eventos y ocasiones especiales."
    }
  ];


  return (

    <section
      id="servicios"
      className="bg-white px-6 md:px-12 py-16"
    >

      <div className="max-w-7xl mx-auto">


        <h2 className="text-4xl font-bold text-[#14532D] text-center">
          Nuestros servicios
        </h2>


        <p className="text-black text-center mt-4 text-lg">
          Soluciones personalizadas para cada ocasión
        </p>



        <div className="grid md:grid-cols-3 gap-8 mt-12">


          {servicios.map((servicio, index) => (

            <div
              key={index}
              className="bg-[#f8f3e8] rounded-xl p-8 shadow-md hover:shadow-xl transition"
            >

              <h3 className="text-2xl font-bold text-[#14532D]">
                {servicio.titulo}
              </h3>


              <p className="mt-4 text-black">
                {servicio.descripcion}
              </p>


            </div>

          ))}


        </div>


      </div>


    </section>

  );
}