import { Injectable } from '@angular/core';
import Vary from '../utils/Vary';
import { HttpClient } from '@angular/common/http';
import { ProductModel } from '../models/ProductModel';

@Injectable({
  providedIn: 'root'
})
export class Productservice {
   private readonly baseURL =Vary.PRODUCT_URL;
  constructor(private http: HttpClient) { }

  get(id: number) {
    return this.http.get<ProductModel>(this.baseURL + "/" + id);
  }

  add(formData: FormData) {
    return this.http.post<ProductModel>(this.baseURL, formData);
  }

  put(id: number, formData: FormData) {
    return this.http.put<ProductModel>(this.baseURL + "/" + id, formData);
  }

  delete(id: number) {
    return this.http.delete(this.baseURL + "/" + id);
  }
}
