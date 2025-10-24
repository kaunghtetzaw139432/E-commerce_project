import { Component } from '@angular/core';
import { ChildcatModel } from '../../models/cateogries';
import { Apiservice } from '../../apiservice';
import { Childcatservice } from '../childcatservice';
import Vary from '../../utils/Vary';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-childcatall',
  imports: [RouterLink,CommonModule,ReactiveFormsModule],
  templateUrl: './childcatall.html',
  styleUrl: './childcatall.css'
})
export class Childcatall {
categories: ChildcatModel[] = [];
  constructor(private apiService: Apiservice,private ChildcatService:Childcatservice) { }

  _loadCategories() {
    this.categories = [];
    this.apiService.getChildcats().subscribe((cts) => {
       console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((cat:ChildcatModel)=>{
        cat.image=Vary.getImage(cat.image);
        this.categories.push(cat);
      })
    })

  }
  ngOnInit() {
    this._loadCategories();
  }


  deleteCat(id: number) {
      this.ChildcatService.delete(id).subscribe(()=>{
        this._loadCategories();
      })
  }
}
