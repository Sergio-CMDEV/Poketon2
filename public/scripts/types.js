let tipos = { 
    normal: {
        superEffective: [],
        notVeryEffective: ["rock", "steel"],
        noEffect: ["ghost"]
    },
    fire: {
        superEffective: ["grass", "ice", "bug", "steel"],
        notVeryEffective: ["fire", "water", "rock", "dragon"],
        noEffect: []
    },
    water: {
        superEffective: ["fire", "ground", "rock"],
        notVeryEffective: ["water", "grass", "dragon"],
        noEffect: []
    },
    electric: {
        superEffective: ["water", "flying"],
        notVeryEffective: ["electric", "grass", "dragon"],
        noEffect: ["ground"]
    },
    grass: {
        superEffective: ["water", "ground", "rock"],
        notVeryEffective: ["fire", "grass", "poison", "flying", "bug", "dragon", "steel"],
        noEffect: []
    },
    ice: {
        superEffective: ["grass", "ground", "flying", "dragon"],
        notVeryEffective: ["fire", "water", "ice", "steel"],
        noEffect: []
    },
    fighting: {
        superEffective: ["normal", "ice", "rock", "dark", "steel"],
        notVeryEffective: ["poison", "flying", "psychic", "bug", "fairy"],
        noEffect: ["ghost"]
    },
    poison: {
        superEffective: ["grass", "fairy"],
        notVeryEffective: ["poison", "ground", "rock", "ghost"],
        noEffect: ["steel"]
    },
    ground: {
        superEffective: ["fire", "electric", "poison", "rock", "steel"],
        notVeryEffective: ["grass", "bug"],
        noEffect: ["flying"]
    },
    flying: {
        superEffective: ["grass", "fighting", "bug"],
        notVeryEffective: ["electric", "rock", "steel"],
        noEffect: []
    },
    psychic: {
        superEffective: ["fighting", "poison"],
        notVeryEffective: ["psychic", "steel"],
        noEffect: ["dark"]
    },
    bug: {
        superEffective: ["grass", "psychic", "dark"],
        notVeryEffective: ["fire", "fighting", "poison", "flying", "ghost", "steel", "fairy"],
        noEffect: []
    },
    rock: {
        superEffective: ["fire", "ice", "flying", "bug"],
        notVeryEffective: ["fighting", "ground", "steel"],
        noEffect: []
    },
    ghost: {
        superEffective: ["psychic", "ghost"],
        notVeryEffective: ["dark"],
        noEffect: ["normal"]
    },
    dragon: {
        superEffective: ["dragon"],
        notVeryEffective: ["steel"],
        noEffect: ["fairy"]
    },
    dark: {
        superEffective: ["psychic", "ghost"],
        notVeryEffective: ["fighting", "dark", "fairy"],
        noEffect: []
    },
    steel: {
        superEffective: ["ice", "rock", "fairy"],
        notVeryEffective: ["fire", "water", "electric", "steel"],
        noEffect: []
    },
    fairy: {
        superEffective: ["fighting", "dragon", "dark"],
        notVeryEffective: ["fire", "poison", "steel"],
        noEffect: []
    }
};

window.onload = function () {

    document.getElementById("botonCalcular").addEventListener("click", calcular);

    /*async function comprobante(nombre) {
        let respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        return respuesta.ok;
    }*/

    async function obtenerTipo(nombre) {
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

    function multiplicador(tipoAtacante, tiposDefensor) {
        let mult = 1;
        for (let i = 0; i < tiposDefensor.length; i++) {
            if (tipos[tipoAtacante].superEffective.includes(tiposDefensor[i])) {
                mult *= 2;
            } else if (tipos[tipoAtacante].notVeryEffective.includes(tiposDefensor[i])) {
                mult *= 0.5;
            } else if (tipos[tipoAtacante].noEffect.includes(tiposDefensor[i])) {
                mult *= 0;
            }
        }

        return mult;
    }

    async function calcular () {
        let pokemon1 = document.getElementById("pokemon1").value;
        let pokemon2 = document.getElementById("pokemon2").value;
        let tipos1 = await obtenerTipo(pokemon1.trim().toLowerCase());
        let tipos2 = await obtenerTipo(pokemon2.trim().toLowerCase());

        //let existe1 = await comprobante(pokemon1);
        //let existe2 = await comprobante(pokemon2);

        let texto = "";
        for (let i = 0; i < tipos1.length; i++) {
            let mult = multiplicador(tipos1[i], tipos2);
            texto += `${tipos1[i]} contra ${pokemon2}: x${mult}<br>`;
        }
        if (!tipos1 || !tipos2) {
            document.getElementById("solucion").innerHTML = "Error de pokemon, no encontrado";
            return;
        } else {
            document.getElementById("solucion").innerHTML = texto;
        }
        /*if (tipos1 && tipos2) {    
            document.getElementById("solucion").innerHTML=`<p>El pokemon 1 es ${pokemon1}<br>El pokemon 2 es ${pokemon2}</p>`
        } else {
            document.getElementById("solucion").innerHTML=`Error de pokemon, no encontrado`
        }*/
    }
}