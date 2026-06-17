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

