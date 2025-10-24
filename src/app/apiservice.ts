import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Vary from './utils/Vary';
import { CatModel, ChildcatModel, SubcatModel } from './models/cateogries';
import { tagModel } from './models/tag';
import { ProductModel } from './models/ProductModel';

@Injectable({
  providedIn: 'root'
})
export class Apiservice {

  private readonly API_URL = Vary.API_URL;
  constructor(private http: HttpClient) { }

  getCategories() {
    return this.http.get<CatModel[]>(this.API_URL + '/cats');
  }

  getSubcats() {
    return this.http.get<SubcatModel[]>(this.API_URL + '/subcats')
  }
  getChildcats() {
    return this.http.get<ChildcatModel[]>(this.API_URL + '/childcats')
  }

  getTags() {
    return this.http.get<tagModel[]>(this.API_URL + '/tags')
  }

  getProducts() {
    return this.http.get<ProductModel[]>(this.API_URL + '/products')
  }
  login(data: Object) {
    return this.http.post<any>(this.API_URL + '/login', data)
  }

   register(data: Object) {
    return this.http.post<any>(this.API_URL + '/register', data)
  }

   sendOrder(data: Object) {
    return this.http.post<any>(this.API_URL + '/orders', data)
  }

    getMyOrder() {
    return this.http.get<any>(this.API_URL + '/myorders')
  }

}
