import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Apiservice } from '../../apiservice';
import { CatModel } from '../../models/cateogries';
import { CommonModule } from '@angular/common';
import Vary from '../../utils/Vary';
import { Catservice } from '../catservice';


@Component({
  selector: 'app-catall',
  imports: [RouterLink,CommonModule],
  templateUrl: './catall.html',
  styleUrl: './catall.css'
})
export class Catall {

  categories: CatModel[] = [];
  constructor(private apiService: Apiservice,private catService:Catservice) { }

  _loadCategories() {
    this.categories = [];
    this.apiService.getCategories().subscribe((cts) => {
       console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((cat:CatModel)=>{
        cat.image=Vary.getImage(cat.image);
        this.categories.push(cat);
      })
    })

  }
  ngOnInit() {
    this._loadCategories();
  }


  deleteCat(id: number) {
      this.catService.delete(id).subscribe(()=>{
        this._loadCategories();
      })
  }
}
