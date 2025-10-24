import { Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { orderModel } from '../models/OrderModel';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import Vary from '../utils/Vary';

@Component({
  selector: 'app-orderhistory',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './orderhistory.html',
  styleUrl: './orderhistory.css'
})
export class Orderhistory {
  orders: orderModel[] = [];
  constructor(private apiservice: Apiservice) { }

  ngOnInit() {
    this.apiservice.getMyOrder().subscribe(
      response => {
        console.log(response);
        this.orders = response as orderModel[];
      },
      error => {
        console.log(error);
      }
    )
  }
  getImage(image:string){
    return Vary.getImage(image);
  }
}
