import { Component } from '@angular/core';
import { Roleservice } from '../roleservice';
import { RoleModel } from '../../models/roleModel';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-roleall',
  imports: [RouterLink,ReactiveFormsModule,CommonModule],
  templateUrl: './roleall.html',
  styleUrl: './roleall.css'
})
export class Roleall {
  roles: RoleModel[] = [];
  constructor(private roleService: Roleservice) { }

  _loadCategories() {
    this.roles = [];
    this.roleService.all().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((role:RoleModel) => {
      this.roles=cts;
      
      })
    })

  }
  ngOnInit() {
    this._loadCategories();
  }


  deleteCat(id: number) {
    this.roleService.delete(id).subscribe(() => {
      this._loadCategories();
    })
  }
}
