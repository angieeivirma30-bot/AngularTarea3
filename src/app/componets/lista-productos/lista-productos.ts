import { Component, OnInit, Inject } from '@angular/core';
import { CurrencyPipe, DatePipe} from '@angular/common';
import { DescuentoPipe } from '../../pipes/descuento-pipe';
import { Producto, Productos } from '../../service/productos';

@Component({
  selector: 'app-lista-productos',
  imports: [
     CurrencyPipe,
     DescuentoPipe,
     DatePipe
  ],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css',
})

export class ListaProductos implements OnInit {

  ProductoLista: Producto[] = [];

  private productoService = Inject(Productos);

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.ProductoLista = this.productoService.getProductos();
  }

  agregarProductoSimulado(): void{
    const ejemploproducto = ['cafe','harina','azucar']
    const nombrealeatorio = ejemploproducto[Math.floor(Math.random() * ejemploproducto.length)]; //genera un nombre aleatorio de producto
    const anioaleatorio = Math.floor(Math.random() * 3) + 2024; //genera un año aleatorio entre 2024 y 2026
    const mesaleatorio = Math.floor(Math.random() * 12) + 1; //genera un mes aleatorio entre 1 y 12
    const diaaleatorio = Math.floor(Math.random() * 28) + 1;
    const fechaaleatoria = new Date(anioaleatorio, mesaleatorio - 1, diaaleatorio); //crea una fecha aleatoria
    const dineroaleatorio = Math.floor(Math.random() * 1000) + 1; //genera un precio aleatorio entre 1 y 1000
    const descuentoaleatorio = Math.floor(Math.random() * 100) + 1;

    const nuevoProducto: Omit<Producto, 'id'> = {
      nombre: nombrealeatorio,  
      descuento: descuentoaleatorio,
      precio: dineroaleatorio,
      fecha: fechaaleatoria
    };
    
    this.productoService.addProducto(nuevoProducto);
    //cargo el producto
    this.cargarProductos(); //actualiza la lista de productos después de agregar uno nuevo

  }

} //llave de la clase ListaProductos

