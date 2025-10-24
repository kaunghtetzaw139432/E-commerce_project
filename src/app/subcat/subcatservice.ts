import { Injectable } from '@angular/core';
import Vary from '../utils/Vary';
import { HttpClient } from '@angular/common/http';
import { SubcatModel } from '../models/cateogries';

@Injectable({
  providedIn: 'root'
})
export class Subcatservice {
   private readonly baseURL =Vary.SUBCAT_URL;
  constructor(private http: HttpClient) { }

  get(id: number) {
    return this.http.get<SubcatModel>(this.baseURL + "/" + id);
  }

  add(formData: FormData) {
    return this.http.post<SubcatModel>(this.baseURL, formData);
  }

  put(id: number, formData: FormData) {
    return this.http.put<SubcatModel>(this.baseURL + "/" + id, formData);
  }

  delete(id: number) {
    return this.http.delete(this.baseURL + "/" + id);
  }
}
