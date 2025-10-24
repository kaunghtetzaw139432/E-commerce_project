import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { tagModel } from '../../models/tag';
import { Tagservice } from '../tagservice';
import { Apiservice } from '../../apiservice';
import Vary from '../../utils/Vary';

@Component({
  selector: 'app-tagedit',
   imports: [RouterLink, CommonModule,ReactiveFormsModule],
  templateUrl: './tagedit.html',
  styleUrl: './tagedit.css'
})
export class Tagedit {
  EditForm = new FormGroup({
    name: new FormControl(''),
    image: new FormControl('')
  });
  editId: number | null = null;
  selectedFile: File | null = null;
  isSubmitting = false;
 
  tags: tagModel[] = []
  constructor(private tagService: Tagservice, private router: Router, private route: ActivatedRoute, private apiService: Apiservice) {
    this.editId = Number(this.route.snapshot.paramMap.get('id'));
  }
  _loadCategories() {
    this.tags = [];
    this.apiService.getTags().subscribe((cts) => {
      console.log('received categories:', cts)
      cts.forEach((tag: tagModel) => {
        tag.image = Vary.getImage(tag.image);
        this.tags.push(tag);
      })
    })
  }
  ngOnInit() {
    this._loadCategories();
    if (this.editId) {
      this.tagService.get(this.editId).subscribe((tag) => {
        this.EditForm.patchValue(tag);
      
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
      this.tagService.put(this.editId, formData).subscribe({
        next: (response => {
          this.router.navigate(['/tags'])

        }),
        error: (error => {
          console.error('Error adding tags:', error)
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
