export default function Hero() {
  return (
    <section className="bg-[#f8f3e8] px-6 md:px-12 py-16">

      <div className="max-w-7xl mx-auto">

        <div className="relative rounded-3xl overflow-hidden shadow-xl">

          <img
            src="/portada.jpg"
            alt="MNG Grabados Laser"
            className="w-full h-[650px] object-cover"
          />


          <div className="absolute inset-0 flex items-center">

            <div className="bg-white/90 p-8 md:p-12 rounded-2xl ml-6 md:ml-12 max-w-xl">


              <h1 className="text-4xl font-bold text-[#14532D]">
                Personalizamos tus ideas
              </h1>


              <p className="text-xl text-black mt-5 font-semibold">
                Grabado láser • Regalos empresariales • Indumentaria personalizada
              </p>


              <p className="text-black mt-4">
                Diseños únicos para empresas,
                eventos y regalos especiales.
              </p>



              <div className="flex gap-4 mt-8">


                <a
                  href="#productos"
                  className="bg-[#14532D] text-white px-7 py-3 rounded-xl font-bold"
                >
                  Ver productos
                </a>


                <a
                  href="https://wa.me/3442663411"
                  target="_blank"
                  className="border-2 border-[#14532D] text-[#14532D] px-7 py-3 rounded-xl font-bold"
                >
                  Consultar
                </a>


              </div>


            </div>

          </div>


        </div>

      </div>


    </section>
  );
}