import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SubcatModel } from '../../models/cateogries';
import { Childcatservice } from '../childcatservice';
import { Apiservice } from '../../apiservice';
import Vary from '../../utils/Vary';

@Component({
  selector: 'app-childcatedit',
  imports: [RouterLink,ReactiveFormsModule,CommonModule],
  templateUrl: './childcatedit.html',
  styleUrl: './childcatedit.css'
})
export class Childcatedit {
 EditForm = new FormGroup({
    name: new FormControl(''),
    image: new FormControl(''),
    subcatId: new FormControl(0)
  });
  editId: number | null = null;
  selectedFile: File | null = null;
  isSubmitting = false;
  currentImage = "";
  cats: SubcatModel[] = []
  constructor(private childcatService: Childcatservice, private router: Router, private route: ActivatedRoute, private apiService: Apiservice) {
    this.editId = Number(this.route.snapshot.paramMap.get('id'));
  }
  _loadCategories() {
    this.cats = [];
    this.apiService.getSubcats().subscribe((cts) => {
      console.log('received categories:', cts)
      cts.forEach((cat: SubcatModel) => {
        cat.image = Vary.getImage(cat.image);
        this.cats.push(cat);
      })
    })
  }
  ngOnInit() {
    this._loadCategories();
    if (this.editId) {
      this.childcatService.get(this.editId).subscribe((category) => {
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
      this.childcatService.put(this.editId, formData).subscribe({
        next: (response => {
          this.router.navigate(['/childcats'])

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
