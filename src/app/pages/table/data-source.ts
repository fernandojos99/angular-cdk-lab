import { CollectionViewer, DataSource } from '@angular/cdk/collections'; // es una clase abstracta 
import { BehaviorSubject, Observable } from 'rxjs';

import { Product } from './../../models/product.model';

export class DataSourceProduct extends DataSource<Product> {

  data = new BehaviorSubject<Product[]>([]);
  originalData: Product[]=[]; 

  connect(): Observable<Product[]> {
    return this.data;
  }

  /**Cuando se manda a llamar este metdo el valor del 
   * observable data ,toma el valor de "products"
   */
  init(products: Product[]) {
    this.data.next(products);
    this.originalData=products; 
  }

  getTotal() {
    const products = this.data.getValue(); // con esto obtenemos el contenido del observable
    return products
        .map(item => item.price)
        .reduce((price, total) => price + total, 0);
  }

  //Partial es que todas las propiedades sean opciones 
  update(id: Product['id'], changes: Partial<Product>) { 
    const products = this.data.getValue();
    const productIndex = products.findIndex(item => item.id === id);
    if (productIndex !== -1) {   // esto lo hace porque si la posicion es 0 , el 0 se interpreta como false 
                                //en javascript
      products[productIndex] = {
        ...products[productIndex],
        ...changes,
      }
      this.data.next(products);// recordar con next asignamos el siguiente valor 
    }
  }

/**Aqui vamos a hacer la busqueda con la informacion que tenemos en memoria , pero en otros casos 
 * tendriamos que hacer las queries pertinenetes , en memoria me refiero a lo que hay en "data"
 */
  find(query: string) {
    const newProducts = this.originalData.filter(item => item.title.toLowerCase().includes(query.toLowerCase()));
    this.data.next(newProducts);
  }

// Esta es una solucion mejorada ya que busca en 3 columnas y no solo por el titulo
// find(query: string) {
//     const newProducts = this.originalData
//     .filter(item => {
//       const word = `${item.id}-${item.title}-${item.price}`;
//       return word.toLowerCase().includes(query.toLowerCase())
//     });
//     this.data.next(newProducts);
//   }

  disconnect() { }

}