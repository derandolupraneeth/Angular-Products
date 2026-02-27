import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { insert } from './insert-products/insert';
import { Update } from './update-products/update';
import { Allproducts } from './allproducts/allproducts';


@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private apiUrl = "http://localhost:5236/api/Product";

constructor(private http: HttpClient){}

ProductInsert(product: insert):Observable<insert>{
  return this.http.post<insert>(this.apiUrl,product);
}

ProductsUpdate(product: Update):Observable<Update>{
  return this.http.put<Update>(this.apiUrl, product);
}

GetProducts():Observable<Allproducts[]>{
  return this.http.get<Allproducts[]>(this.apiUrl)
}


  
}
