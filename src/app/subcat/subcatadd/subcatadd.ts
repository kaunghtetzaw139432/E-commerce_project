import { Component } from '@angular/core';
import { Subcatservice } from '../subcatservice';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CatModel } from '../../models/cateogries';
import { Apiservice } from '../../apiservice';
import Vary from '../../utils/Vary';

@Component({
  selector: 'app-subcatadd',
  imports: [RouterLink,CommonModule,ReactiveFormsModule],
  templateUrl: './subcatadd.html',
  styleUrl: './subcatadd.css'
})
export class Subcatadd {
  constructor(private SubcatService:Subcatservice,private router:Router,private apiService:Apiservice){}
  AddForm = new FormGroup({
    name: new FormControl(''),
    image: new FormControl(''),

  })

  selectedFile: File | null = null;
  isSubmitting = false;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      this.AddForm.patchValue({ image: file.name })
    }
  }

  onSubmit() {
    if (this.AddForm.valid && this.selectedFile) {
      this.isSubmitting = true;
      const formData = new FormData();
      formData.append('name', this.AddForm.get('name')?.value || '');
      formData.append('file', this.selectedFile)

      this.SubcatService.add(formData).subscribe({
        next:(response=>{
             this.router.navigate(['/subcats']);
        }),
        error:(error=>{
          console.log('Error adding category',error)
        }),
        complete:()=>{
          this.isSubmitting=false;
          this.AddForm.reset();
          this.selectedFile=null;
        }
      })
    }
  }
   categories: CatModel[] = [];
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
}
