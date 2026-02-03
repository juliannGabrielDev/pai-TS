class Mascota {
  nombre: string;
  edad: number;

  constructor(nombre: string, edad: number) {
    this.nombre = nombre;
    this.edad = edad;
  }

  saludar(): string {
    return `Hola, soy ${this.nombre}`;
  }

  cumplirAnios(): void {
    this.edad += 1;
  }

  mostrarEdad(): string {
    return `Tengo ${this.edad} años.`;
  }
}

export default Mascota;
