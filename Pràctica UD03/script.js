//Creamos las calses que nos pide el ejercicio
//creacion de la clase LiniaCOmanda
class LiniaComanda {
    //creamos el constructor con las caracteristicas que pide el ejercio
    constructor(producte, preu, quantitat) {
        //comprobamos que sigan las reglas, si las siguen se gurada, si no enseña un error por consola
        if (typeof producte === "string" && producte.trim() !== "") {
            this.producte = producte.trim();
        } else {
            console.error('La linea del pedido necesita un producto');
        }

        if (typeof preu === "number" && preu > 0) {
            this.preu = preu;
        } else {
            console.error('La linea del pedido necesita un precio > 0');
        }

        if (Number.isInteger(quantitat) && quantitat > 0) {
            this.quantitat = quantitat;
        } else {
            console.error('La linea del pedido necesita una cantidad > 0 y entera');
        }
    }
    //creamos los metodos que nos pide el ejercicio
    //Metodo subtotal
    subtotal() {
        //devuelve el total de cada line teniendo en cuenta el ptrcio y la cantidad
        return this.preu * this.quantitat;
    }
    //metodo desDeObjeto
    static desDeObjecte(dato) {
        //devuelve una nueva linie usando la informacion que nosotros le damos
        return new LiniaComanda(dato.producte, dato.preu, dato.quantitat);
    }
}

//creacion de la calse Caomanda
class Comanda {
    //creamos el constructor con las caracteristicas que pide el ejercio
    constructor(id, client, estat, linies) {
        //comprobamos que sigan las reglas, si las siguen se gurada, si no enseña un error por consola
        if (Number.isInteger(id) && id > 0) {
            this.id = id;
        } else {
            console.error('El pedido requiere un id valido');
        }

        if (typeof client === "string" && client.trim() !== "") {
            this.client = client.trim();
        } else {
            console.error('El pedido requiere un cliente valido');
        }

        if (typeof estat === "string" && estat.trim() !== "") {
            this.estat = estat.trim();
        } else {
            console.error('El pedido requiere un estado valido');
        }

        if (Array.isArray(linies) && linies.length > 0) {
            this.linies = linies;
        } else {
            console.error('Linias espera un objeto "Linia Comanda"');
        }
    }
    //cremos los metodos que pide el ejercicio
    //metodo para calcular el total de la comanda sumando el subtotal de cada linea
    total() {
        //usamos reduce para ir acumulando el subtotal de todas las lineas empezando desde 0
        return this.linies.reduce((acumulat, linia) => acumulat + linia.subtotal(), 0);
    }
    //metodo para calcular el total de unidades sumando la cantidad de cada linea
    totalUnitats() {
        //usamos reduce para ir acumulando las unidades de todas las lineas empezando desde 0
        return this.linies.reduce((acumulat, linia) => acumulat + linia.quantitat, 0);
    }

    //Metodo resumen
    resum() {
        //creamos una variabel para guardar la informacion de las lineas con cierta explicacion
        const liniesComanda = this.linies
            .map(linia => `${linia.producte} - ${linia.preu}€ - ${linia.quantitat} unitat/s`)
            .join('\n ');
        //devolvemos un resumen del pedido usando la variabel para las linias de este
        return `La comanda ${this.id} ha sido pedida por ${this.client} tiene un estado de "${this.estat}" y contiene:\n ${liniesComanda}`;
    }
    //metodo des de objteo
    static desDeObjecte(dato) {
        //creamos una variabel para guardar una array de cada linea usando el metodo desdeobjeto de la linea
        const lineaIstanciada = dato.linies.map(linia => LiniaComanda.desDeObjecte(linia));
        //devolvemos la nueva comanda con las lineas
        return new Comanda(dato.id, dato.client, dato.estat, lineaIstanciada);
    }
}

//Funciones que usaremos para el ejercicio
//funcion importar comanda
function importarComandes(text) {
    //declaracion de variables
  const comandes = [];
  const idsUsados = [];
  let comanda;
//hacemos un try y devolvemos un error si no se puede
  try {
    comanda = JSON.parse(text);

    //comprobamos que el pedido sea un array
    if (!Array.isArray(comanda)) {
        //si no lo es lo enseñamos por consola
      console.error('El pedido no es un Array');
    } else {
        //si es un array hacemos unas comporbaciones
      comanda.forEach((c, posicioComanda) => {
        //comprobamos que el id sea un numero entero y no s ehaya usado antes
        if (Number.isInteger(c.id) && c.id > 0 && !idsUsados.includes(c.id)) {
            //comporbamos que el cliente sea un string y no este vacio
          if (typeof c.client === "string" && c.client.trim() !== "") {
            //hacemos la misma comporbacion para el estado
            if (typeof c.estat === "string" && c.estat.trim() !== "") {
                //ahora comprobamos que las linias sea una array y que este no este vacio
              if (Array.isArray(c.linies) && c.linies.length > 0) {
                //declaracion de variables
                const liniesValides = [];
                let pedidoTieneErrores = false;
                
                //comporbacoines por parte de las lineas
                c.linies.forEach((l, posicioLinea) => {
                  if (typeof l.producte === "string" && l.producte.trim() !== "") {
                    if (typeof l.preu === "number" && l.preu > 0) {
                      if (Number.isInteger(l.quantitat) && l.quantitat > 0) {
                        //si cumple todos los requisitos se guarda en un array como un nueva linia del pedido
                        liniesValides.push(new LiniaComanda(
                          l.producte.trim(),
                          l.preu,
                          l.quantitat
                        ));
                      } else {
                        //si algo da error se enseña el error por consola dando la posicion  tanto de la comanda como lienadel fallo y el porque
                        pedidoTieneErrores = true;
                        console.error(`En el pedido ${posicioComanda} la linea ${posicioLinea} necesita una quantitat entera positiva`);
                      }
                    } else {
                      pedidoTieneErrores = true;
                      console.error(`En el pedido ${posicioComanda} la linea ${posicioLinea} necesita un precio numerico > 0`);
                    }
                  } else {
                    pedidoTieneErrores = true;
                    console.error(`En el pedido ${posicioComanda} la linea ${posicioLinea} necesita un producto en formato string`);
                  }
                });
                //si peel pedido no tiene errores
                if (!pedidoTieneErrores) {
                    //se sube el id del pedido, a un array, para evitar duplicados
                  idsUsados.push(c.id);
                  //se sube a un nuevo array la comanda
                  comandes.push(new Comanda(
                    c.id,
                    c.client.trim(),
                    c.estat.trim(),
                    liniesValides
                  ));
                }
              } else {
                //si haglo falla en la Comanda se enseña por consola con la posision de la comanda
                console.error(`El pedido ${posicioComanda} necesita un array de linies con al menos un producto`);
              }
            } else {
              console.error(`El estado del pedido ${posicioComanda} tiene que ser un string lleno`);
            }
          } else {
            console.error(`El cliente del pedido ${posicioComanda} tiene que ser un string lleno`);
          }
        } else {
          console.error(`El id del pedido ${posicioComanda} tiene que ser un numero positivo y no puede estar usado`);
        }
      });
    }
  } catch (error) {
    console.error('Error en el JSON principal');
  }
  //al acabar de comporbar se devuelve el array de comandes
  return comandes;
}

//funcion de añadir comanda que recibe como parametro la comanda original y la comanda que se añade
function afegirComanda(comandaOriginal, comandaAfegida) {
    //copiamos el array original reconstruyendo cada instancia con desDeObjecte para no modificar el original
    const comandaNova = comandaOriginal.map(element => Comanda.desDeObjecte(element));

    //comprobamos si lo que nos pasan para añadir es un array y si no lo es lo metemos dentro de uno
    const llistaAfegir = Array.isArray(comandaAfegida) ? comandaAfegida : [comandaAfegida];

    //recorremos las comandas que queremos añadir y las subimos al array final como instancias de Comanda
    llistaAfegir.forEach(element => {
        comandaNova.push(Comanda.desDeObjecte(element));
    });

    //al acabar devolvemos el nuevo array con todas las comandas juntadas
    return comandaNova;
}

//funcion eliminar comanda que recibe como parametros el array de comandas y el id de la comanda a borrar
function eliminarComanda(comandes, idComanda) {
    //filtramos las comandas que no tengan ese id y reconstruimos sus instancias con desDeObjecte
    return comandes
        .filter(element => element.id !== idComanda)
        .map(element => Comanda.desDeObjecte(element));
}

//funcion cambiar estado que recibe como parametros el array de comandas, el id de la comanda a modificar y el nuevo estado
function canviarEstat(comanda, idComanda, estatNou) {
    //recorremos el array original devolviendo un nuevo array sin modificar el original
    return comanda.map(element => {
        //reconstruimos la instancia de la comanda actual con desDeObjecte
        const copia = Comanda.desDeObjecte(element);
        //comprobamos si el id coincide con el que buscamos
        if (copia.id === idComanda) {
            //si coincide le cambiamos el estado por el nuevo
            copia.estat = estatNou;
        }
        //devolvemos la instancia (modificada o no)
        return copia;
    });
}

//funcion buscar cliente que recibe como parametros el array de comandas y el nombre del cliente a buscar
function cercaClient(comandes, client) {
    //filtramos las comandas que coincidan con el cliente quitando espacios y reconstruimos sus instancias
    return comandes
        .filter(element => element.client.trim() === client.trim())
        .map(element => Comanda.desDeObjecte(element));
}

//funcion buscar por estado que recibe como parametros el array de comandas y el estado a buscar
function cercaPerEstat(comandes, estat) {
    //filtramos las comandas que coincidan con el estado quitando espacios y reconstruimos sus instancias
    return comandes
        .filter(element => element.estat.trim() === estat.trim())
        .map(element => Comanda.desDeObjecte(element));
}

//funcion ordenar por total que recibe como parametro el array de comandas
function ordenarPerTotal(comandes) {
    //hacemos una copia reconstruyendo las instancias con desDeObjecte para no mutar el array original
    const copia = comandes.map(element => Comanda.desDeObjecte(element));

    //ordenamos la copia de mayor a menor usando el metodo total() de cada comanda
    copia.sort((a, b) => b.total() - a.total());

    //al acabar devolvemos el nuevo array ya ordenado
    return copia;
}

//funcion generar informe que recibe como parametro el array de comandas
function generarInforme(comandes) {
    //calculamos la facturacion total sumando el total de cada comanda con reduce
    const facturacioTotal = comandes.reduce((acc, c) => acc + c.total(), 0);

    //buscamos la comanda mas cara comparando el total de cada comanda con la guardada
    const comandaMesCara = comandes.reduce((max, c) => {
        //si aun no tenemos comanda guardada o la actual es mayor devolvemos la actual
        if (max === null || c.total() > max.total()) {
            return c;
        }
        //si no es mayor seguimos manteniendo la que ya teniamos guardada
        return max;
    }, null);

    //contamos cuantas comandas hay por cada estado guardandolo en un objeto
    const comandesPerEstat = comandes.reduce((acc, c) => {
        //sumamos 1 al contador de ese estado o lo iniciamos en 1 si no existia
        acc[c.estat] = (acc[c.estat] || 0) + 1;
        return acc;
    }, {});

    //contamos las unidades totales vendidas de cada producto guardandolo en un objeto
    const productesVenuts = comandes.reduce((acc, c) => {
        //recorremos las lineas de cada comanda para ir sumando las cantidades de cada producto
        c.linies.forEach(linia => {
            acc[linia.producte] = (acc[linia.producte] || 0) + linia.quantitat;
        });
        return acc;
    }, {});
    //al acabar devolvemos un objeto con todo el resumen del informe formateado
    return {
        facturacioTotal: Number(facturacioTotal.toFixed(2)),
        comandaMesCara: comandaMesCara ? {
            id: comandaMesCara.id,
            client: comandaMesCara.client,
            estat: comandaMesCara.estat,
            total: comandaMesCara.total()
        } : null,
        comandesPerEstat: comandesPerEstat,
        productesVenuts: productesVenuts
    };
}

//funcion exportar JSON que recibe como parametro los datos que queremos convertir a texto
function exportarJSON(dades) {
    //convertimos los datos a formato JSON con una tabulacion de 2 espacios para que se lea bien y lo devolvemos
    return JSON.stringify(dades, null, 2);
}

//pruebas del codigo
const liniaOk = new LiniaComanda("Teclat", 39.95, 2);
console.log("Subtotal línia vàlida:", liniaOk.subtotal());
const liniaError = new LiniaComanda("", -5, 0);

const textInicial =
'[{"id":101,"client":"Aina","estat":"pendent","linies":[{"producte":"Teclat","preu":39.95,"quantitat":2}, {"producte":"Ratolí","preu":24.5,"quantitat":1}]},{"id":102,"client":"Biel","estat":"enviada","linies":[{"producte":"Monitor","preu":189.9,"quantitat":1}]}]';

const comandes = importarComandes(textInicial);

console.log(`Comanda 101 - Preu total: ${comandes[0].total().toFixed(2)} € | Unitats totals: ${comandes[0].totalUnitats()}`);
console.log(`Comanda 102 - Preu total: ${comandes[1].total().toFixed(2)} € | Unitats totals: ${comandes[1].totalUnitats()}`);

const informe = generarInforme(comandes);
console.log("Facturació total inicial (€):", informe.facturacioTotal.toFixed(2));
console.log("Comanda més cara:", informe.comandaMesCara);

const comandesModificades = canviarEstat(comandes, 101, "entregat");
console.log("Estat comanda 101 (array original):", comandes[0].estat);
console.log("Estat comanda 101 (array modificat):", comandesModificades[0].estat);

const jsonFinal = exportarJSON(comandes);
console.log("Exportació JSON final:\n", jsonFinal);

const comandesReimportades = importarComandes(jsonFinal);

comandesReimportades.forEach(c => {
    console.log(`Comanda ${c.id} és instanceof Comanda:`, c instanceof Comanda);
});