import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Tagservice } from '../tagservice';

@Component({
  selector: 'app-tagadd',
    imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './tagadd.html',
  styleUrl: './tagadd.css'
})
export class Tagadd {
 constructor(private tagService:Tagservice,private router:Router){}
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

      this.tagService.add(formData).subscribe({
        next:(response=>{
             this.router.navigate(['/tags']);
        }),
        error:(error=>{
          console.log('Error adding categoru',error)
        }),
        complete:()=>{
          this.isSubmitting=false;
          this.AddForm.reset();
          this.selectedFile=null;
        }
      })
    }
  }
}
