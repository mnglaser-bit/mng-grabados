"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";


export default function Productos() {

  const [productos, setProductos] = useState([]);


  useEffect(() => {

    obtenerProductos();

  }, []);



  async function obtenerProductos() {

    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .order("id", { ascending: false });



    if (!error) {

      setProductos(data);

    } else {

      console.log(error);

    }

  }



  return (

    <section
      id="productos"
      className="bg-white px-6 md:px-12 py-16"
    >


      <div className="max-w-7xl mx-auto">


        <h2 className="text-4xl font-bold text-[#14532D] text-center">
          Nuestros productos
        </h2>


        <p className="text-black text-center mt-4 text-lg">
          Productos personalizados realizados a medida
        </p>



        <div className="grid md:grid-cols-3 gap-8 mt-12">


          {productos.map((producto) => (

            <div
              key={producto.id}
              className="bg-[#f8f3e8] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
            >


              {producto.imagen && (

                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  className="w-full h-64 object-cover"
                />

              )}



              <div className="p-6">


                <h3 className="text-2xl font-bold text-[#14532D]">
                  {producto.nombre}
                </h3>



                <p className="text-black mt-3">
                  {producto.descripcion}
                </p>



                <p className="text-black text-xl font-bold mt-4">
                  ${Number(producto.precio).toLocaleString("es-AR")}
                </p>



                <p className="text-[#14532D] font-semibold mt-2">
                  {producto.categoria}
                </p>



                <a
                  href={`https://wa.me/3442663411?text=Hola,%20quiero%20consultar%20por%20${producto.nombre}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-5 bg-[#14532D] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#166534] transition"
                >
                  Consultar WhatsApp
                </a>



              </div>


            </div>


          ))}


        </div>


      </div>


    </section>

  );

}