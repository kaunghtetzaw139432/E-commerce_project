import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Productservice } from '../productservice';
import { CatModel, ChildcatModel, SubcatModel } from '../../models/cateogries';
import { tagModel } from '../../models/tag';
import { Apiservice } from '../../apiservice';
import Vary from '../../utils/Vary';

@Component({
  selector: 'app-productadd',
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './productadd.html',
  styleUrl: './productadd.css'
})
export class Productadd {
  categories: CatModel[] = [];
  subcats: SubcatModel[] = [];
  childcats: ChildcatModel[] = [];
  tags: tagModel[] = [];
  constructor(private productService: Productservice, private router: Router, private apiService: Apiservice) { }
  AddForm = new FormGroup({
    name: new FormControl(''),
    image: new FormControl(''),
    catId: new FormControl(''),
    subcatId: new FormControl(''),
    childcatId: new FormControl(''),
    tagId: new FormControl(''),
    description: new FormControl(''),
    price:new FormControl(0)
  })

  selectedFiles: File[] | null = null;
  isSubmitting = false;

  onFileSelected(event: any) {
    this.selectedFiles = event.target.files;
  }

  onSubmit() {
    if (this.AddForm.valid && this.selectedFiles) {
      this.isSubmitting = true;
      const formData = new FormData();
      formData.append('name', this.AddForm.get('name')?.value || '');
      for (let file of this.selectedFiles) {
        formData.append('files', file);                 //('')ka backend dto ka hr nt tu ya ml
      }
      formData.append('price', String(this.AddForm.get('price')?.value || 0));
      formData.append('catId', this.AddForm.get('catId')?.value || '');
      formData.append('subcatId', this.AddForm.get('subcatId')?.value || '');
      formData.append('childcatId', this.AddForm.get('childcatId')?.value || '');
      formData.append('tagId', this.AddForm.get('tagId')?.value || '');

      this.productService.add(formData).subscribe({
        next: (response => {
          this.router.navigate(['/products']);
        }),
        error: (error => {
          console.log('Error adding products', error)
        }),
        complete: () => {
          this.isSubmitting = false;
          this.AddForm.reset();
          this.selectedFiles = null;
        }
      })
    }
  }
  ngOnInit() {
    this._loadCats();
    this._loadSubcats();
    this._loadChildcats();
    this._loadTag();
  }
  _loadCats() {
    this.categories = [];
    this.apiService.getCategories().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((cat: CatModel) => {
        cat.image = Vary.getImage(cat.image);
        this.categories.push(cat);
      });
    })
  }

  _loadSubcats() {
    this.subcats = [];
    this.apiService.getSubcats().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((cat: SubcatModel) => {
        cat.image = Vary.getImage(cat.image);
        this.subcats.push(cat);
      });
    })
  }

  _loadChildcats() {
    this.childcats = [];
    this.apiService.getChildcats().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((cat: ChildcatModel) => {
        cat.image = Vary.getImage(cat.image);
        this.childcats.push(cat);
      });
    })
  }

  _loadTag() {
    this.tags = [];
    this.apiService.getTags().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((tag: tagModel) => {
        tag.image = Vary.getImage(tag.image);
        this.tags.push(tag);
      });
    })
  }
}
