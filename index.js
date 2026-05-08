const [,, comando, argumento] = process.argv;


  async function obtenerProductos(id = null) {
    try{

        const url = id ? `https://fakestoreapi.com/products/${id}` : `https://fakestoreapi.com/products/`

        const resultado = await fetch(url)
        const datos = await resultado.json()
        console.log(datos)

    }catch (error) {
        console.error("Error al obtener productos: ", error)
    }
  }

  async function agregarProducto(titulo, precio, categoria) {
        const product = { title: titulo, price: Number(precio), category: categoria};

        try{
            const resultado = await fetch('https://fakestoreapi.com/products', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(product)
                                    })
            const datos = await resultado.json()
            console.log("Producto agregado: ", datos)

        }catch(error){
            console.error("Error al Agregar Producto: ", error)
        }
  }

  async function eliminarProducto(id) {
    
        try{
            const resultado = await fetch(`https://fakestoreapi.com/products/${id}`, {
                                method: 'DELETE'
                                })
            const datos = await resultado.json()
            console.log(datos)

        }catch(error){
            console.error("Error al Borrar Producto: ", error)
        }

  }


  if (comando === "GET"){

        if(!argumento){
            console.log("Falta indicar products o products/id")
        }else if (argumento.startsWith("products")){

            const [, id] = argumento.split("/")

            obtenerProductos(id)
        }
  }

  if (comando === "POST"){
        const [titulo, precio, categoria] = process.argv.slice(3)

        if(!titulo || !precio || !categoria){
            console.log("Faltan datos del producto")
        }else if(!isNaN(Number(precio))){
            agregarProducto(titulo, precio, categoria)
        }else {
            console.log("El precio no es un numero")
        }
  }

  if (comando === "DELETE"){

        if(!argumento){
            console.log("Falta indicar products/id")
        }else if(argumento.startsWith("products")){
            const [, id] = argumento.split("/")

            if(!id){
                console.log("Falta el id del producto")
            }else{
                eliminarProducto(id)
            }

        }
  }