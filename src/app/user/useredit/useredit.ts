import { Component } from '@angular/core';
import { RoleModel } from '../../models/roleModel';
import { Userservice } from '../userservice';
import { Roleservice } from '../../role/roleservice';
import { ActivatedRoute } from '@angular/router';
import { UserModel } from '../../models/UserModel';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-useredit',
  imports: [CommonModule],
  templateUrl: './useredit.html',
  styleUrl: './useredit.css'
})
export class Useredit {
  roles: RoleModel[] = []
  userId = 0;
  user:UserModel |null =null;
  constructor(private userService: Userservice, private roleService: Roleservice, private route: ActivatedRoute) {
    this.userId = this.route.snapshot.params['id'];

  }

  ngOnInit() {
    this._loadRoles();
    this._loadUser();
  }
  _loadRoles() {
    this.roles = [];
    this.roleService.all().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((role: RoleModel) => {
        this.roles = cts;
        this._loadUser();

      })
    })

  }
  _loadUser(){
    this.userService.get(this.userId).subscribe((user)=>{
      this.user=user;
      this.user.roles.forEach((userRole)=>{
        this.roles=this.roles.filter(r=>r.id !== userRole.id);
      })
    })
  }
  addRole(roleId:number){
    this.userService.addRole(this.userId,roleId).subscribe(()=>{
      this._loadRoles();
    })
  }

   removeRole(roleId:number){
    this.userService.removeRole(this.userId,roleId).subscribe(()=>{
      this._loadRoles();
    })
  }
}
