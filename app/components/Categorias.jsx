export default function Categorias() {

  const categorias = [
    "Mates",
    "Llaveros",
    "Regalos empresariales",
    "Indumentaria estampada",
    "Grabados",
    "Souvenirs"
  ];


  return (

    <section className="bg-[#f8f3e8] px-6 md:px-12 py-16">


      <div className="max-w-7xl mx-auto">


        <h2 className="text-4xl font-bold text-[#14532D] text-center">
          Categorías
        </h2>


        <p className="text-black text-center mt-4 text-lg">
          Elegí el producto ideal para cada ocasión
        </p>



        <div className="grid md:grid-cols-3 gap-8 mt-12">


          {categorias.map((categoria, index) => (

            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition text-center"
            >

              <h3 className="text-2xl font-bold text-[#14532D]">
                {categoria}
              </h3>

            </div>

          ))}


        </div>


      </div>


    </section>

  );

}