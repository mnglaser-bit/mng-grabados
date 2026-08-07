export default function Footer() {

  return (

    <footer
      id="contacto"
      className="bg-[#14532D] text-white px-6 md:px-12 py-12"
    >


      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">


        <div>

          <img
            src="/logo.png"
            alt="MNG Grabados Laser"
            className="w-48 mb-5"
          />


          <p className="text-white">
            Productos personalizados,
            grabado láser y regalos empresariales.
          </p>

        </div>




        <div>

          <h3 className="text-2xl font-bold mb-5">
            Servicios
          </h3>


          <ul className="space-y-2">

            <li>Grabado láser</li>
            <li>Corte láser</li>
            <li>Sublimación</li>
            <li>Indumentaria estampada</li>
            <li>Regalos empresariales</li>

          </ul>

        </div>




        <div>

          <h3 className="text-2xl font-bold mb-5">
            Contacto
          </h3>


          <p>
            WhatsApp: 3442663411
          </p>


          <p className="mt-3">
            Instagram: @MNGGrabadosLaser
          </p>


          <p className="mt-3">
            Argentina
          </p>


        </div>


      </div>



      <div className="border-t border-white mt-10 pt-6 text-center">

        <p>
          © 2026 MNG Grabados Laser. Todos los derechos reservados.
        </p>

      </div>


    </footer>

  );

}