import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from 'src/app/models/product.model';
import { DataSourceProduct } from './data-source';
import { FormControl } from '@angular/forms';
import { debounce, debounceTime } from 'rxjs';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html'
})
export class TableComponent implements OnInit {

  // products: Product[] = [];
  dataSource= new DataSourceProduct();
  
  // columns:string[]=['id','title','price']
  //el orden en que aparecen es como termina la columna 
  columns:string[]=['#No','Name','price','cover','actions']
  total=0;
  imagenLimpia="";

  input =new FormControl('',{nonNullable:true});

  constructor(
    private http:HttpClient 
  ) { }

// se usaba con arreglos 
//   ngOnInit(): void {
//     this.http.get<Product[]>('https://api.escuelajs.co/api/v1/products')
//     .subscribe(data => {
//       this.products = data;
//       this.total=this.products.map(item=> item.price)
//       .reduce((price,total)=>price+total,0);
//     })
    
// }


  ngOnInit(): void {
    this.http.get<Product[]>('https://api.escuelajs.co/api/v1/products')
    .subscribe(data => {
    this.dataSource.init(data);
    this.total=this.dataSource.getTotal();
  });
  this.input.valueChanges
  .pipe(
    debounceTime(300) // Esto retrasa las emisiones de un observable hasta 
  )                    // que se cumpla el tiempo 
  .subscribe(value=>{
    console.log(value);
    this.dataSource.find(value);
  } )
    
}

update(product:Product){
  this.dataSource.update(product.id,{price:20});


}




}

