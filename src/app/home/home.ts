import { Component } from '@angular/core';
import { ProductModel } from '../models/ProductModel';
import { Apiservice } from '../apiservice';
import Vary from '../utils/Vary';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { dbProduct } from '../models/dbProduct';
import { count } from 'rxjs';
import { ChangeService } from '../change-service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  products: ProductModel[] = [];
  constructor(private apiservice: Apiservice,private changeService:ChangeService) { }
  ngOnInit() {
    this._loadProducts();
  }

  _loadProducts() {
    this.products = [];
    this.apiservice.getProducts().subscribe((cts) => {
      console.log('Received products:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((prodcut: ProductModel) => {
        // cat.image=Vary.getImage(cat.image);
        let images: string[] = [];
        prodcut.images.forEach((img) => {
          images.push(Vary.getImage(img))
        });
        prodcut.images = images;
        this.products.push(prodcut);
      })
    })

  }
  addToCart(product: ProductModel) {
    let dbProduct = JSON.parse(localStorage.getItem("products") || "[]");
    let existingProduct = dbProduct.find((p: dbProduct) => p.id === product.id);
    if (existingProduct) {
      existingProduct.count++;
    } else {
      let newProduct: dbProduct = {
        id: product.id,
        name: product.name,
        price: product.price,
        images: product.images,
        count: 1
      }
      dbProduct.push(newProduct)

    }
    localStorage.setItem("products", JSON.stringify(dbProduct));
    this.changeService.updateProductcount(dbProduct.length);

  }
  
}
