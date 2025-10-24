import { Component } from '@angular/core';
import { dbProduct } from '../models/dbProduct';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ChangeService } from '../change-service';
import { Apiservice } from '../apiservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cartpage',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cartpage.html',
  styleUrl: './cartpage.css'
})
export class Cartpage {
  products: dbProduct[] = [];
  constructor(private changeService: ChangeService, private apiService: Apiservice,private route:Router) {
    this.products = JSON.parse(localStorage.getItem('products') || '[]')
  }
  reduceProduct(product: dbProduct) {
    if (product.count > 1) {
      product.count--;
    } else {
      this.removeProduct(product);
    }
    this.uploadLocalStore();
  }
  removeProduct(product: dbProduct) {
    this.products = this.products.filter(p => p.id !== product.id);
    this.uploadLocalStore();
    this.changeService.updateProductcount(this.products.length)
  }

  uploadLocalStore() {
    localStorage.setItem("products", JSON.stringify(this.products))
  }

  plusProduct(product: dbProduct) {
    product.count++;
    this.uploadLocalStore();
  }

  getTotalPrice(): number {
    return this.products.reduce((total, product) => total + (product.price * product.count), 0)
  }

  checkout() {
    let items = this.products.map(product => ({
      id: product.id,
      count: product.count
    }));
    let orderData = {
      items: items,
      total: this.getTotalPrice()
    }
    console.log("check out");

    this.apiService.sendOrder(orderData).subscribe(
      response => {
        this.clearCart();
        this.route.navigate(['history'])
      },
      error => {
        console.log(error)
      }
    )
  }

  ngOnInit() {
    this.changeService.updateProductcount(this.products.length)
  }

  clearCart() {
    this.products = [];
    this.uploadLocalStore();
    this.changeService.updateProductcount(0);
  }

}
