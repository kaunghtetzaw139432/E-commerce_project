import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductModel } from '../../models/ProductModel';
import { Apiservice } from '../../apiservice';
import { Productservice } from '../productservice';
import Vary from '../../utils/Vary';

@Component({
  selector: 'app-productall',
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './productall.html',
  styleUrl: './productall.css'
})
export class Productall {
  products: ProductModel[] = [];
  constructor(private apiService: Apiservice, private productService: Productservice) { }

  _loadProducts() {
    this.products = [];
    this.apiService.getProducts().subscribe((cts) => {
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
  ngOnInit() {
    this._loadProducts();
  }


  deleteCat(id: number) {
    this.productService.delete(id).subscribe(() => {
      this._loadProducts();
    })
  }
}
