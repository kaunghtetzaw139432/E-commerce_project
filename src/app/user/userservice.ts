import { Injectable } from '@angular/core';
import Vary from '../utils/Vary';
import { HttpClient } from '@angular/common/http';
import { UserModel } from '../models/UserModel';

@Injectable({
  providedIn: 'root'
})
export class Userservice {
  private readonly baseURL = Vary.USER_URL;
  constructor(private http: HttpClient) { }

  get(id: number) {
    return this.http.get<UserModel>(this.baseURL + "/" + id);
  }

  all() {
    return this.http.get<UserModel[]>(this.baseURL);
  }


  addRole(userId: number, roleId: number) {
    return this.http.put<any>(this.baseURL + "/add/role/" + userId + "/" + roleId, {});
  }

  removeRole(userId: number, roleId: number) {
    return this.http.put<any>(this.baseURL + "/remove/role/" + userId + "/" + roleId, {});
  }


}
