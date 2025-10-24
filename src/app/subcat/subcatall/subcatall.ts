import { Component } from '@angular/core';
import { SubcatModel } from '../../models/cateogries';
import { Apiservice } from '../../apiservice';
import { Subcatservice } from '../subcatservice';
import Vary from '../../utils/Vary';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-subcatall',
  imports: [RouterLink,CommonModule],
  templateUrl: './subcatall.html',
  styleUrl: './subcatall.css'
})
export class Subcatall {
 categories: SubcatModel[] = [];
  constructor(private apiService: Apiservice,private SubcatService:Subcatservice) { }

  _loadCategories() {
    this.categories = [];
    this.apiService.getSubcats().subscribe((cts) => {
       console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((cat:SubcatModel)=>{
        cat.image=Vary.getImage(cat.image);
        this.categories.push(cat);
      })
    })

  }
  ngOnInit() {
    this._loadCategories();
  }


  deleteCat(id: number) {
      this.SubcatService.delete(id).subscribe(()=>{
        this._loadCategories();
      })
  }
}
