import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatModel } from '../../models/cateogries';
import { Catservice } from '../catservice';
import { Apiservice } from '../../apiservice';
import Vary from '../../utils/Vary';

@Component({
  selector: 'app-catedit',
  imports: [RouterLink, CommonModule,ReactiveFormsModule],
  templateUrl: './catedit.html',
  styleUrl: './catedit.css'
})
export class Catedit {
  EditForm = new FormGroup({
    name: new FormControl(''),
    image: new FormControl('')
  });
  editId: number | null = null;
  selectedFile: File | null = null;
  isSubmitting = false;
  currentImage = "";
  cats: CatModel[] = []
  constructor(private catService: Catservice, private router: Router, private route: ActivatedRoute, private apiService: Apiservice) {
    this.editId = Number(this.route.snapshot.paramMap.get('id'));
  }
  _loadCategories() {
    this.cats = [];
    this.apiService.getCategories().subscribe((cts) => {
      console.log('received categories:', cts)
      cts.forEach((cat: CatModel) => {
        cat.image = Vary.getImage(cat.image);
        this.cats.push(cat);
      })
    })
  }
  ngOnInit() {
    this._loadCategories();
    if (this.editId) {
      this.catService.get(this.editId).subscribe((category) => {
        this.EditForm.patchValue(category);
        this.currentImage = Vary.getImage(category.image);
      })
    }
  }
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      this.EditForm.patchValue({ image: file.name })
    }
  }
   onSubmit() {
    if (this.editId && this.EditForm.valid && this.selectedFile) {
      this.isSubmitting = true;
      const formData = new FormData();
      formData.append('name', this.EditForm.get('name')?.value || '');
      formData.append('file', this.selectedFile);
      this.catService.put(this.editId, formData).subscribe({
        next: (response => {
          this.router.navigate(['/cats'])

        }),
        error: (error => {
          console.error('Error adding category:', error)
        }),
        complete: () => {
          this.isSubmitting = false;
          this.EditForm.reset();
          this.selectedFile = null;
        }
      });
    }
  }
}
