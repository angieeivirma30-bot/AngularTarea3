import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'descuento',
})
export class DescuentoPipe implements PipeTransform {
  transform(value: number, discountpercent: number): number {
    //para aplicar descuento surgen las siguientes validaciones:
    //si el valor del descuento es null
    if (!value || isNaN(value)) {
      return 0; //devuelve 0 si el valor no es un número válido
    }
    //si el valor del descuento invalido
    if (!discountpercent ) {
      return value; //devuelve el precio original sin descuento
    }
    //si el valor del descuento es menor a 0 o mayor a 100
    if (discountpercent < 0 || discountpercent > 100) {
      return value; //devuelve el precio original sin descuento
    }
    //aplico el descuento al precio original
    const discountedPrice = value - (value * discountpercent / 100);
    return discountedPrice; //devuelve el precio con descuento aplicado
  }
}
