import { Injectable } from '@angular/core';
import Vary from '../utils/Vary';
import { HttpClient } from '@angular/common/http';
import { tagModel } from '../models/tag';

@Injectable({
  providedIn: 'root'
})
export class Tagservice {
   private readonly baseURL =Vary.TAG_URL;
  constructor(private http: HttpClient) { }

  get(id: number) {
    return this.http.get<tagModel>(this.baseURL + "/" + id);
  }

  add(formData: FormData) {
    return this.http.post<tagModel>(this.baseURL, formData);
  }

  put(id: number, formData: FormData) {
    return this.http.put<tagModel>(this.baseURL + "/" + id, formData);
  }

  delete(id: number) {
    return this.http.delete(this.baseURL + "/" + id);
  }
}
