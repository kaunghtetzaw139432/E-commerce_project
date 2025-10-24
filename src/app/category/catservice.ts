import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CatModel } from '../models/cateogries';
import Vary from '../utils/Vary';



@Injectable({
  providedIn: 'root'
})
export class Catservice {
  private readonly baseURL =Vary.CAT_URL;
  constructor(private http: HttpClient) { }

  get(id: number) {
    return this.http.get<CatModel>(this.baseURL + "/" + id);
  }

  add(formData: FormData) {
    return this.http.post<CatModel>(this.baseURL, formData);
  }

  put(id: number, formData: FormData) {
    return this.http.put<CatModel>(this.baseURL + "/" + id, formData);
  }

  delete(id: number) {
    return this.http.delete(this.baseURL + "/" + id);
  }
}
