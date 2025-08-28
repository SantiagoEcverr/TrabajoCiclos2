//imprimir numeros del 1 al 10
let i = 1; 
while (i <= 10) {
    
  console.log(i);
   i++;
}

//Suma los 10 primeros numeros

let y = 1;
let suma = 0;

while (y <= 10) {
  suma += y;
  y++; 
}
console.log("La suma de los primeros 10 números es:", suma);

//generar la tabla de un numero dado 

function generarTabla(numero) {
    let n = 1; 
  console.log(`Tabla del ${numero}:`);
  while (n <= 10) {
     
    console.log(`${numero} x ${n}} = ${numero * n}`);
    n++;
  }
}
generarTabla(9)

//contar veces que aparece "a" en una face 

function contarA(texto) {
    let k = 1; 
  let contador = 0;

  while (k < texto.length) {
    if (texto[k].toLowerCase() === 'a') {
      contador++;
     

    }
    k++;
  }

  return contador;
}
let frase = "Analizar cadenas ayuda a aprender algoritmos";
console.log(`Cantidad de 'a':`, contarA(frase));

//para saber el factotial de un numero

function calcularFactorial(n) {
  if (n < 0 || isNaN(n)) {
    return "El número debe ser un entero no negativo.";
  }
  let b = 2; 
  let factorial = 1;
  
  while (b <= n ) {
    factorial *= b;
    b++;
  }

  return `El factorial de ${n} es ${factorial}.`;
}

console.log(calcularFactorial(9)); 

// filtar numero pares y devolver yn arrai

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pares = filtrarPares(numeros);

function filtrarPares(array) {
  if (!Array.isArray(array)) {
    return "Entrada inválida: se esperaba un array.";
  }
  let x = 0;
  let resultado = []
  while (x < array.length === 0) {
    x++;

  }

  return array.filter(num => typeof num === 'number' && num % 2 === 0);
  x++;
}
console.log(pares); 

//calculo de la suma de los primeros numeros naturales

function sumaCuadrados(n) {
  if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
    return "Por favor ingresa un número natural válido (entero positivo).";
  }
  let d = 1; 
  let suma = 0;
  while (d <= n ) {
    suma += d * d;
    d++;
    
  }

  return `La suma de los cuadrados de los primeros ${n} números naturales es ${suma}.`;
}

console.log(sumaCuadrados(10)); 

//potencia de un numero sin usar operador **

function potencia(base, exponente) {
  if (typeof base !== 'number' || typeof exponente !== 'number' || !Number.isInteger(exponente)) {
    return "Entrada inválida: se espera un número base y un exponente entero.";
  }

  let resultado = 1;
  let t = 0;

  // Exponente positivo
  if (exponente >= 0) {
    while (t < exponente) {
      resultado *= base;
       t++;
    }
  } else {
    while ( t < Math.abs(exponente)) {
      resultado *= base;
      t++
    }
    resultado = 1 / resultado;
  }

  return resultado;
}
console.log(potencia(5, 8));  
console.log(potencia(4, -2)); 

//funcion que genera y devuelve los primeros numeros naturales de la serie fibonacci

function generarFibonacci(n) {
  if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
    return "Por favor ingresa un número entero positivo.";
  }

  const serie = [];
  let z = 0;

  while (z < n) {
    if (z === 0) {
      serie.push(0);
    } else if (z === 1) {
      serie.push(1);
    } else {
      serie.push(serie[z - 1] + serie[z - 2]);
    }
    z++;
  }

  return serie;
}

console.log(generarFibonacci(10)); //define los numeros que quieres de la serie fibonacci

//tablas dado un numero 

function generarTablaMultiplicar(numero, hasta = 10) {
  if (typeof numero !== 'number' || !Number.isInteger(numero)) {
    return "Entrada inválida: se esperaba un número entero.";
  }

  const tabla = [];
  let u = 1;

  while ( u <= hasta) {
    tabla.push(`${numero} x ${u} = ${numero * u}`);
     u++;
  }

  return tabla;
}

// Ejemplo de uso:
console.log(generarTablaMultiplicar(7));