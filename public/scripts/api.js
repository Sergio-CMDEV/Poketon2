export async function obtenerTipo(nombre) {
        // Pide los datos a la pokeAPi y devuelve sus tipos ["tipo1", "tipo2"] (si no existe devuelve null)
        let respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        if (!respuesta.ok) {
            return null;
        }
        let datos = await respuesta.json();
        let listaTipos = [];
        for (let i = 0; i < datos.types.length; i++) {
            listaTipos.push(datos.types[i].type.name);
        }
    return listaTipos;
}       
