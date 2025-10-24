import { Component } from '@angular/core';
import { UserModel } from '../../models/UserModel';
import { Userservice } from '../userservice';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-userall',
  imports: [CommonModule,RouterLink],
  templateUrl: './userall.html',
  styleUrl: './userall.css'
})
export class Userall {
  users: UserModel[] = [];
  constructor(private userService: Userservice) { }

  _loadUsers() {
    this.users = [];
    this.userService.all().subscribe((cts) => {
      console.log('Received users:', cts); // ဒီမှာ log ကြည့်
      this.users = cts;
    })

  }
  ngOnInit() {
    this._loadUsers();
  }


}
