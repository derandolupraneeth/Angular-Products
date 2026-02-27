import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product-service';
import { error } from 'console';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-allproducts',
  imports: [CommonModule],
  templateUrl: './allproducts.html',
  styleUrl: './allproducts.css',
})
export class Allproducts implements OnInit {
  public id: any[] = [];
  public name: any[] = [];
  public price: any[] = [];

  public productData: any[] = [];

  constructor(private objService: ProductService) {}

  ngOnInit(): void {
    this.objService.GetProducts().subscribe({
      next: (data) => {
        this.productData = data;
      },
      error:(error)=> console.log("error...")
    });
  }
}
