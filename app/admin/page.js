"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";


export default function AdminPage() {


  const [clave, setClave] = useState("");
  const [acceso, setAcceso] = useState(false);


  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [imagen, setImagen] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState("");

  const [productos, setProductos] = useState([]);
  const [editando, setEditando] = useState(null);



  function entrar(){

    if(clave === "MNG2026"){

      setAcceso(true);

    }else{

      alert("Contraseña incorrecta");

    }

  }





  function seleccionarImagen(e){

    const archivo = e.target.files[0];

    setImagen(archivo);


    if(archivo){

      setVistaPrevia(URL.createObjectURL(archivo));

    }

  }





  async function guardarProducto(){


    let urlImagen = "";



    if(imagen){


      const nombreArchivo =
      Date.now()+"-"+imagen.name;



      const {error:errorSubida}=await supabase.storage
      .from("productos")
      .upload(nombreArchivo,imagen);



      if(errorSubida){

        alert(errorSubida.message);
        return;

      }



      const {data}=supabase.storage
      .from("productos")
      .getPublicUrl(nombreArchivo);



      urlImagen=data.publicUrl;


    }





    const {error}=await supabase
    .from("productos")
    .insert([{

      nombre,
      descripcion,
      precio,
      categoria,
      imagen:urlImagen

    }]);



    if(error){

      alert(error.message);

    }else{

      alert("Producto guardado");

      limpiarFormulario();

      cargarProductos();

    }

  }







  async function cargarProductos(){

    const {data,error}=await supabase
    .from("productos")
    .select("*")
    .order("id",{ascending:false});



    if(!error){

      setProductos(data);

    }

  }






  useEffect(()=>{

    if(acceso){

      cargarProductos();

    }

  },[acceso]);






  function editarProducto(producto){


    setEditando(producto);

    setNombre(producto.nombre);
    setDescripcion(producto.descripcion);
    setPrecio(producto.precio);
    setCategoria(producto.categoria);

    setVistaPrevia(producto.imagen);


    window.scrollTo({
      top:0,
      behavior:"smooth"
    });


  }







  async function actualizarProducto(){


    let urlImagen = editando.imagen;




    if(imagen){


      const nombreArchivo =
      Date.now()+"-"+imagen.name;



      const {error:errorSubida}=await supabase.storage
      .from("productos")
      .upload(nombreArchivo,imagen);



      if(errorSubida){

        alert(errorSubida.message);
        return;

      }



      const {data}=supabase.storage
      .from("productos")
      .getPublicUrl(nombreArchivo);



      urlImagen=data.publicUrl;


    }






    const {error}=await supabase
    .from("productos")
    .update({

      nombre,
      descripcion,
      precio,
      categoria,
      imagen:urlImagen

    })
    .eq("id",editando.id);





    if(error){

      alert(error.message);

    }else{


      alert("Producto actualizado");


      limpiarFormulario();

      cargarProductos();


    }


  }







  async function eliminarProducto(id){


    const confirmar=confirm("¿Eliminar producto?");


    if(!confirmar)return;



    const {error}=await supabase
    .from("productos")
    .delete()
    .eq("id",id);



    if(error){

      alert(error.message);

    }else{

      alert("Producto eliminado");

      cargarProductos();

    }

  }







  function limpiarFormulario(){


    setEditando(null);

    setNombre("");
    setDescripcion("");
    setPrecio("");
    setCategoria("");

    setImagen(null);
    setVistaPrevia("");

  }







  if(!acceso){


    return (

      <main className="min-h-screen bg-[#f8f3e8] flex items-center justify-center">


        <div className="bg-white p-8 rounded-xl shadow-xl">


          <h1 className="text-3xl font-bold text-[#14532D] mb-5">
            Administrador MNG
          </h1>


          <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e)=>setClave(e.target.value)}
          className="border-2 border-[#14532D] p-3 rounded-lg text-black"
          />


          <button
          onClick={entrar}
          className="mt-5 bg-[#14532D] text-white px-6 py-3 rounded-lg"
          >

          Entrar

          </button>


        </div>


      </main>

    )

  }







  return (

    <main className="min-h-screen bg-[#f8f3e8] px-6 py-12">


      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8">



        <h1 className="text-4xl font-bold text-[#14532D] mb-8 text-center">

        {editando ? "Editar producto" : "Nuevo producto"}

        </h1>





        <input
        value={nombre}
        onChange={(e)=>setNombre(e.target.value)}
        placeholder="Nombre"
        className="w-full border-2 border-[#14532D] p-3 rounded-lg text-black mb-4"
        />



        <textarea
        value={descripcion}
        onChange={(e)=>setDescripcion(e.target.value)}
        placeholder="Descripción"
        className="w-full border-2 border-[#14532D] p-3 rounded-lg text-black mb-4"
        />



        <input
        value={precio}
        onChange={(e)=>setPrecio(e.target.value)}
        placeholder="Precio"
        className="w-full border-2 border-[#14532D] p-3 rounded-lg text-black mb-4"
        />



        <select
        value={categoria}
        onChange={(e)=>setCategoria(e.target.value)}
        className="w-full border-2 border-[#14532D] p-3 rounded-lg text-black mb-4"
        >

          <option>Mates</option>
          <option>Llaveros</option>
          <option>Regalos empresariales</option>
          <option>Indumentaria estampada</option>
          <option>Grabados</option>
          <option>Souvenirs</option>

        </select>




        <input
        type="file"
        onChange={seleccionarImagen}
        className="text-black mb-4"
        />



        {
        vistaPrevia &&
        <img
        src={vistaPrevia}
        className="w-full h-64 object-cover rounded-xl mb-4"
        />
        }





        <button
        onClick={editando ? actualizarProducto : guardarProducto}
        className="w-full bg-[#14532D] text-white py-4 rounded-xl font-bold"
        >

        {editando ? "Actualizar producto" : "Guardar producto"}

        </button>



        {
        editando &&

        <button
        onClick={limpiarFormulario}
        className="w-full mt-3 bg-black text-white py-3 rounded-xl"
        >

        Cancelar edición

        </button>

        }





        <hr className="my-10"/>





        <div className="grid md:grid-cols-3 gap-6">


        {
        productos.map((producto)=>(


          <div
          key={producto.id}
          className="bg-[#f8f3e8] p-5 rounded-xl"
          >


          <img
          src={producto.imagen}
          className="w-full h-40 object-cover rounded-lg"
          />



          <h3 className="font-bold text-[#14532D] text-xl mt-3">
          {producto.nombre}
          </h3>



          <button
          onClick={()=>editarProducto(producto)}
          className="bg-[#14532D] text-white px-4 py-2 rounded-lg mt-4"
          >

          Editar

          </button>



          <button
          onClick={()=>eliminarProducto(producto.id)}
          className="bg-black text-white px-4 py-2 rounded-lg mt-4 ml-2"
          >

          Eliminar

          </button>


          </div>


        ))

        }


        </div>



      </div>


    </main>

  );

}