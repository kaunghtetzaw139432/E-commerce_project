import { Injectable } from '@angular/core';
import Vary from '../utils/Vary';
import { HttpClient } from '@angular/common/http';
import { ChildcatModel } from '../models/cateogries';

@Injectable({
  providedIn: 'root'
})
export class Childcatservice {
     private readonly baseURL =Vary.CHILDCAT_URL;
  constructor(private http: HttpClient) { }

  get(id: number) {
    return this.http.get<ChildcatModel>(this.baseURL + "/" + id);
  }

  add(formData: FormData) {
    return this.http.post<ChildcatModel>(this.baseURL, formData);
  }

  put(id: number, formData: FormData) {
    return this.http.put<ChildcatModel>(this.baseURL + "/" + id, formData);
  }

  delete(id: number) {
    return this.http.delete(this.baseURL + "/" + id);
  }
}
