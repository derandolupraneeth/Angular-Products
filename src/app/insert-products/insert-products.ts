import { Component } from '@angular/core';
import { ProductService } from '../product-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { insert } from './insert';
@Component({
  selector: 'app-insert-products',
  imports: [ReactiveFormsModule],
  templateUrl: './insert-products.html',
  styleUrl: './insert-products.css',
})
export class InsertProducts {

constructor(private objService : ProductService){}
  productForm= new FormGroup({
    id:new FormControl(),
    name:new FormControl(),
    price:new FormControl(),
  })

  save():void{
    
    const formData1 = this.productForm.value as insert;
    this.objService.ProductInsert(formData1).subscribe(s => {alert("Record saved")});
    this.productForm.reset()
}
}
