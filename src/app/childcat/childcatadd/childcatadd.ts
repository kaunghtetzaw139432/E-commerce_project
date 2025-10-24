import { Component } from '@angular/core';
import { Childcatservice } from '../childcatservice';
import { Router, RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatModel, SubcatModel } from '../../models/cateogries';
import Vary from '../../utils/Vary';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-childcatadd',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './childcatadd.html',
  styleUrl: './childcatadd.css'
})
export class Childcatadd {
  constructor(private ChildcatService: Childcatservice, private router: Router, private apiService: Apiservice) { }
  AddForm = new FormGroup({
    name: new FormControl(''),
    image: new FormControl(''),
    subcatId: new FormControl()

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
      formData.append('subcatId', this.AddForm.get('catId')?.value || '');

      this.ChildcatService.add(formData).subscribe({
        next: (response => {
          this.router.navigate(['/childcats']);
        }),
        error: (error => {
          console.log('Error adding category', error)
        }),
        complete: () => {
          this.isSubmitting = false;
          this.AddForm.reset();
          this.selectedFile = null;
        }
      })
    }
  }
  categories: SubcatModel[] = [];
  _loadCategories() {
    this.categories = [];
    this.apiService.getSubcats().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((cat: SubcatModel) => {
        cat.image = Vary.getImage(cat.image);
        this.categories.push(cat);
      })
    })

  }
  ngOnInit() {
    this._loadCategories();
  }
}
