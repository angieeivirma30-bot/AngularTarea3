import { Injectable } from '@angular/core';

export interface Producto{
  id: number;
  nombre: string;
  precio: number;
  descuento: number;
  fecha: Date;
}

@Injectable({
  providedIn: 'root',
})
export class Productos {
  private ListaProductos: Producto[] = [
    {id: 1,
      nombre: 'Cafe',
      precio: 100,
      descuento: 10,
      fecha: new Date('2023-01-01')
    }
  ];

//método para obtener lista de productos
  getProductos() {
    return [...this.ListaProductos];
  }

//método para agregar un nuevo producto y el id me lo crea automáticamente, por eso lo omite
//y le suma 1 con la siguiente instrucción
  addProducto(Producto_raw: Omit<Producto, 'id'>) : Producto{
   const new_producto_id = this.ListaProductos.length > 0
    ? Math.max(...this.ListaProductos.map(Productos => Productos.id)) + 1
    :1;
//paso todos los valores del nuevo producto con el id gebnerado automáticamente
    const new_producto : Producto = {
      id: new_producto_id,
      ...Producto_raw
    };
    //push para agregar el nuevo producto a la lista de productos
    this.ListaProductos.push(new_producto);
  return new_producto;
  } 

//método para eliminar un producto por su id
  deleteProducto(id: number): boolean   {
    const originalLength = this.ListaProductos.length; //guardo la longitud original de la lista de productos
    this.ListaProductos = this.ListaProductos.filter((Producto)=>{
      return   Producto.id !== id
     //filtro el array para eliminar el producto con el id especificado
  })
  return this.ListaProductos.length < originalLength;//devuelvo true si se eliminó un producto, false si no se encontró el id 
}

} //llave de la clase Productos
