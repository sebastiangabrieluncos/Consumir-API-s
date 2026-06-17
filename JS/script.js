const tabla = document.getElementById('tabla')

const obtenerDatos = async () =>  {
    try{
        const respuesta = await fetch ('https://jsonplaceholder.typicode.com/users')
        if (!respuesta.ok){
            console.log('Hubo un error al intentar procesar los datos')
        }else{
            const datos = await respuesta.json ()
            datos.forEach ((dato) =>{
                const tr = document.createElement('tr')
                tr.innerHTML = `
                <td>${dato.id}</td>
                <td>${dato.name}</td>
                <td>${dato.email}</td>
                `
                tabla.appendChild(tr)
                
            })
            
        }
    }catch (error){
        console.log('Ups hubo un error: ' + error.message)
    }
    
}

obtenerDatos();

//node.js es el entorno de ejecución de nuestro código JS ahi podemos hacer el backend

//npm gestor de librerias para node.js que nos permite instalar dependencias que nos sirve para trabajar mas agilmente 


//dependencia AXIOS es una libreria que me permite realizar las peticiones hhtp de una forma mas sensilla --> ventajas: no hace falta que parciemos los datos a json

