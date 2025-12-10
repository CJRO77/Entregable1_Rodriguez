//---------funciones-----------------------------------------------
function saludar() {
  console.log(
    "%cBIENVENIDOS A HOOD & DIAMOND",
    "color: blue; font-size: 20px;"
  );
}

function elegir() {
  switch (number) {
    case 1:
      console.log(
        "%c--------- FACTURA ---------",
        "color: black; font-weight: bold;"
      );
      console.log("Usted eligió: ", productos[0].nombre);
      if (confirmacion) {
        let precioBase = productos[0].precio;
        let iva = precioBase * 0.21;
        let precioFinal = productos[0].precio + iva;

        console.log("Precio Base: $" + precioBase);
        console.log("IVA (21%): $" + iva);
        console.log("Precio Final con IVA: $" + precioFinal);
        console.log(
          "%c--GRACIAS POR TU COMPRA--",
          "color: red; font-weigth: bold;"
        );
      }
      break;
    case 2:
      console.log(
        "%c--------- FACTURA ---------",
        "color: black; font-weight: bold;"
      );
      console.log("Producto: ", productos[1].nombre);
      if (confirmacion) {
        let precioBase = productos[1].precio;
        let iva = precioBase * 0.21;
        let precioFinal = productos[1].precio + iva;
        console.log("Precio Base: $" + precioBase);
        console.log("IVA (21%): $" + iva);
        console.log("TOTAL A PAGAR: $" + precioFinal);
        console.log(
          "%c--GRACIAS POR TU COMPRA--",
          "color: red; font-weigth: bold;"
        );
      }
      break;

    case 3:
      console.log(
        "%c--------- FACTURA ---------",
        "color: black; font-weight: bold;"
      );
      console.log("Usted eligió: ", productos[2].nombre);
      if (confirmacion) {
        let precioBase = productos[2].precio;
        let iva = precioBase * 0.21;
        let precioFinal = productos[2].precio + iva;

        console.log("Precio Base: $" + precioBase);
        console.log("IVA (21%): $" + iva);
        console.log("Precio Final con IVA: $" + precioFinal);
        console.log(
          "%c--GRACIAS POR TU COMPRA--",
          "color: red; font-weigth: bold;"
        );
      }
      break;

    case 4:
      console.log(
        "%c--------- FACTURA ---------",
        "color: black; font-weight: bold;"
      );
      console.log("Usted eligió: ", productos[3].nombre);
      if (confirmacion) {
        let precioBase = productos[3].precio;
        let iva = precioBase * 0.21;
        let precioFinal = productos[3].precio + iva;

        console.log("Precio Base: $" + precioBase);
        console.log("IVA (21%): $" + iva);
        console.log("Precio Final con IVA: $" + precioFinal);
        console.log(
          "%c--GRACIAS POR TU COMPRA--",
          "color: red; font-weigth: bold;"
        );
      }
      break;

    case 5:
      console.log(
        "%c--------- FACTURA ---------",
        "color: black; font-weight: bold;"
      );
      console.log("Usted eligió: ", productos[4].nombre);
      if (confirmacion) {
        let precioBase = productos[4].precio;
        let iva = precioBase * 0.21;
        let precioFinal = productos[4].precio + iva;

        console.log("Precio Base: $" + precioBase);
        console.log("IVA (21%): $" + iva);
        console.log("Precio Final con IVA: $" + precioFinal);
        console.log(
          "%c--GRACIAS POR TU COMPRA--",
          "color: red; font-weigth: bold;"
        );
      }
      break;

    case 6:
      console.log(
        "%c--------- FACTURA ---------",
        "color: black; font-weight: bold;"
      );
      console.log("Usted eligió: ", productos[5].nombre);
      if (confirmacion) {
        let precioBase = productos[5].precio;
        let iva = precioBase * 0.21;
        let precioFinal = productos[5].precio + iva;

        console.log("Precio Base: $" + precioBase);
        console.log("IVA (21%): $" + iva);
        console.log("Precio Final con IVA: $" + precioFinal);
        console.log(
          "%c--GRACIAS POR TU COMPRA--",
          "color: red; font-weigth: bold;"
        );
      }
      break;

    default:
      console.log("Número inválido");
  }
}

//----------Variables-------------------------------------------------
let productos = [
  {
    id: 1,
    nombre: "Gorra Yankees",
    tipo: "beisbol",
    equipo: "Yankees",
    precio: 15000,
  },
  {
    id: 2,
    nombre: "Gorra Dodgers",
    tipo: "beisbol",
    equipo: "Dodgers",
    precio: 15500,
  },
  {
    id: 3,
    nombre: "Gorra Bulls",
    tipo: "basquet",
    equipo: "Bulls",
    precio: 18000,
  },
  {
    id: 4,
    nombre: "Gorra Lakers",
    tipo: "basquet",
    equipo: "Lakers",
    precio: 20000,
  },
  {
    id: 5,
    nombre: "Gorra Mets",
    tipo: "beisbol",
    equipo: "Mets",
    precio: 14500,
  },
  {
    id: 6,
    nombre: "Gorra Celtics",
    tipo: "basquet",
    equipo: "Celtics",
    precio: 17500,
  },
];
//-------Menú con BUCLE---------------------------------------------------------

saludar();

let number;

while (true) {
  let dato = prompt(
    "Ingrese el número del producto que desea comprar:\n1. Yankees\n2. Dodgers\n3. Bulls\n4. Lakers\n5. Mets\n6. Celtics"
  );

  if (!dato) {
    alert("❌ No seleccionaste ningún producto");
    continue; 
  }

  number = parseInt(dato);

  if (number >= 1 && number <= 6) {
    break; 
  }

  alert("❌ Número inválido. Debe ser del 1 al 6.");
}

let confirmacion = confirm("¿Confirmas la compra del producto?");

if (confirmacion) {
  alert("✅ Compra confirmada");
  elegir();
} else {
  console.log("%c❌ Compra cancelada", "color: red; font-size: 15px;");
}