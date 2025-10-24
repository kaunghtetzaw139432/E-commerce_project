import { Injectable } from '@angular/core';
import Vary from '../utils/Vary';
import { HttpClient } from '@angular/common/http';
import { RoleModel } from '../models/roleModel';

@Injectable({
  providedIn: 'root'
})
export class Roleservice {
   private readonly baseURL =Vary.ROLE_URL;
  constructor(private http: HttpClient) { }

  get(id: number) {
    return this.http.get<RoleModel>(this.baseURL + "/" + id);
  }

   all() {
    return this.http.get<RoleModel[]>(this.baseURL );
  }

  add(formData: FormData) {
    return this.http.post<RoleModel>(this.baseURL, formData);
  }

  put(id: number, formData: FormData) {
    return this.http.put<RoleModel>(this.baseURL + "/" + id, formData);
  }

  delete(id: number) {
    return this.http.delete(this.baseURL + "/" + id);
  }
}
