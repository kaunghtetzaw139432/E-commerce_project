import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatModel, SubcatModel } from '../../models/cateogries';
import { Subcatservice } from '../subcatservice';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';
import Vary from '../../utils/Vary';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-subcatedit',
  imports: [RouterLink,ReactiveFormsModule,CommonModule],
  templateUrl: './subcatedit.html',
  styleUrl: './subcatedit.css'
})
export class Subcatedit {
  EditForm = new FormGroup({
    name: new FormControl(''),
    image: new FormControl(''),
    catId: new FormControl(0)
  });
  editId: number | null = null;
  selectedFile: File | null = null;
  isSubmitting = false;
  currentImage = "";
  cats: CatModel[] = []
  constructor(private subcatService: Subcatservice, private router: Router, private route: ActivatedRoute, private apiService: Apiservice) {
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
      this.subcatService.get(this.editId).subscribe((category) => {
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
      this.subcatService.put(this.editId, formData).subscribe({
        next: (response => {
          this.router.navigate(['/subcats'])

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
