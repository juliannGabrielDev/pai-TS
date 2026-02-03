import Mascota from "./Mascota";

const suma = (a: number, b: number): number => a + b;

console.log(suma(5, 5));

const perro = new Mascota("Tobi", 10);
const gato = new Mascota("Genial", 4);

console.log("PERRO================================");
console.log(perro.saludar());
perro.cumplirAnios();
console.log(perro.mostrarEdad());

console.log("GATO================================");
console.log(gato.saludar());
gato.cumplirAnios();
console.log(gato.mostrarEdad());
