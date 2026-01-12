import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from 'src/app/models/product.model';


@Component({
  selector: 'app-scroll',
  templateUrl: './scroll.component.html'
})
export class ScrollComponent implements OnInit {

  products: Product[] = [];
  imagenLimpia="";

  constructor(
    private http:HttpClient 
  ) { }

  ngOnInit(): void {
    this.http.get<Product[]>('https://api.escuelajs.co/api/v1/products')
    .subscribe(data => {
      this.products = data;
    })
    
  }
  limpia(str:string){
  // Quitar los símbolos [ ] " y espacios adicionales
  str = str.replace(/[\[\]"]/g, '').trim();
  return str;
  }


}
