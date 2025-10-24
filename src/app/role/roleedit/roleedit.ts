import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { tagModel } from '../../models/tag';
import { RoleModel } from '../../models/roleModel';
import { Roleservice } from '../roleservice';

@Component({
  selector: 'app-roleedit',
  imports: [RouterLink,CommonModule,ReactiveFormsModule],
  templateUrl: './roleedit.html',
  styleUrl: './roleedit.css'
})
export class Roleedit {
  EditForm = new FormGroup({
    name: new FormControl(''),
  });

  editId: number | null = null;
  isSubmitting = false;
  roles: RoleModel[] = []
  constructor(private roleService: Roleservice, private router: Router, private route: ActivatedRoute) {
    this.editId = Number(this.route.snapshot.paramMap.get('id'));
  }
  ngOnInit() {
    this._loadCategories();
    if (this.editId)
      this.roleService.get(this.editId).subscribe((category) => {
        this.EditForm.patchValue(category);
      })

  }

  onSubmit() {
    if (this.editId && this.EditForm.valid) {
      this.isSubmitting = true;
      const formData = new FormData();
      formData.append('name', this.EditForm.get('name')?.value || '');
      this.roleService.put(this.editId, formData).subscribe({
        next: (response => {
          this.router.navigate(['/roles'])

        }),
        error: (error => {
          console.error('Error adding category:', error)
        }),
        complete: () => {
          this.isSubmitting = false;
          this.EditForm.reset();
        }
      });
    }
  }
  _loadCategories() {
    this.roles = [];
    this.roleService.all().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((role: RoleModel) => {

        this.roles.push(role);

      });

    })
  }
}
