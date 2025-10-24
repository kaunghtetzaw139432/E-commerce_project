import { Component } from '@angular/core';
import { tagModel } from '../../models/tag';
import { Apiservice } from '../../apiservice';
import { Tagservice } from '../tagservice';
import Vary from '../../utils/Vary';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-tagall',
  imports: [RouterLink,CommonModule,ReactiveFormsModule],
  templateUrl: './tagall.html',
  styleUrl: './tagall.css'
})
export class Tagall {
 tags: tagModel[] = [];
  constructor(private apiService: Apiservice,private tagService:Tagservice) { }

  _loadTags() {
    this.tags = [];
    this.apiService.getTags().subscribe((cts) => {
       console.log('Received tags:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((tag:tagModel)=>{
        tag.image=Vary.getImage(tag.image);
        this.tags.push(tag);
      })
    })

  }
  ngOnInit() {
    this._loadTags();
  }


  deleteCat(id: number) {
      this.tagService.delete(id).subscribe(()=>{
        this._loadTags();
      })
  }
}
