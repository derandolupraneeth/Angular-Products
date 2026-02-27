import { Component } from '@angular/core';
import { ProductService } from '../product-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Update } from './update';

@Component({
  selector: 'app-update-products',
  imports: [ReactiveFormsModule],
  templateUrl: './update-products.html',
  styleUrl: './update-products.css',
})
export class UpdateProducts {

 constructor(private objService : ProductService){}
  productForm= new FormGroup({
    id:new FormControl(),
    name:new FormControl(),
    price:new FormControl(),
  })

    update():void{
    const formData2 = this.productForm.value as Update;
    this.objService.ProductsUpdate(formData2).subscribe(t => {alert("Record updated")});

    this.productForm.reset();
  }

}
