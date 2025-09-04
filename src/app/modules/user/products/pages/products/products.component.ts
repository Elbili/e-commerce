import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { log } from 'console';
import { product } from '../../models/product';

@Component({
  selector: 'app-products',
  standalone:true,
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  Products:product[] = []
  private readonly protectedservices =inject(ProductsService)
  ngOnInit(): void {
    this.getAllProduct()
  }
  getAllProduct(){
    this.protectedservices.getAllProducts().subscribe({
      next:(res)=>{
        this.Products =res.data
      }
    })
  }
}
