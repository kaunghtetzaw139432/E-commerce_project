import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatModel, ChildcatModel, SubcatModel } from '../../models/cateogries';
import { tagModel } from '../../models/tag';
import { Productservice } from '../productservice';
import { Apiservice } from '../../apiservice';
import { ProductModel } from '../../models/ProductModel';
import Vary from '../../utils/Vary';

@Component({
  selector: 'app-prodcutedit',
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './prodcutedit.html',
  styleUrl: './prodcutedit.css'
})
export class Prodcutedit {
  categories: CatModel[] = [];
  subcats: SubcatModel[] = [];
  childcats: ChildcatModel[] = [];
  tags: tagModel[] = [];
  EditForm = new FormGroup({
    name: new FormControl(''),
    price: new FormControl(0),
    description: new FormControl(''),
    catId: new FormControl(''),
    subcatId: new FormControl(''),
    childcatId: new FormControl(''),
    tagId: new FormControl(''),
  });
  editId: number = 0;
  selectedFiles: File[] | null = null;
  isSubmitting = false;
  currentImage = "";
  products: ProductModel[] = []
  constructor(private Service: Productservice, private router: Router, private route: ActivatedRoute, private apiService: Apiservice) {
    this.editId = Number(this.route.snapshot.paramMap.get('id'));
  }
  ngOnInit() {
    this._loadCategories();
    this._loadCats();
    this._loadSubcats();
    this._loadChildcats();
    this._loadTag();
    if (this.editId)
      // ...existing code...
      // ...existing code...
this.Service.get(this.editId).subscribe((product) => {
  console.log(product)
  this.EditForm.patchValue({ name: product.name })
  this.EditForm.patchValue({ description: product.description })
  this.EditForm.patchValue({ price: product.price })
  this.EditForm.patchValue({ catId: String(product.category?.id ?? '') })
  this.EditForm.patchValue({ subcatId: String(product.subcat?.id ?? '') })
  this.EditForm.patchValue({ childcatId: String(product.childcat?.id ?? '') })
  this.EditForm.patchValue({ tagId: String(product.tag?.id ?? '') })

  this.currentImage = Vary.getImage((product.images && product.images.length) ? product.images[0] : '');
});
// ...existing code...
    // ...existing code...

  }


  onFileSelected(event: any) {
    this.selectedFiles = event.target.files;
  }

  onSubmit() {

    this._loadCats();
    this._loadSubcats();
    this._loadChildcats();
    this._loadTag();

    if (this.EditForm.valid && this.selectedFiles) {
      this.isSubmitting = true;
      const formData = new FormData();
      formData.append('name', this.EditForm.get('name')?.value || '');
      formData.append('price', String(this.EditForm.get('price')?.value || 0));
      formData.append('description', this.EditForm.get('description')?.value || '');
      formData.append('catId', this.EditForm.get('catId')?.value || '');
      formData.append('subcatId', this.EditForm.get('subcatId')?.value || '');
      formData.append('childcatId', this.EditForm.get('childcatId')?.value || '');
      formData.append('tagId', this.EditForm.get('tagId')?.value || '');
      for (let file of this.selectedFiles) {
        formData.append('files', file);                 //('')ka backend dto ka hr nt tu ya ml
      }

      this.Service.put(this.editId, formData).subscribe({
        next: (response => {
          this.router.navigate(['/products'])

        }),
        error: (error => {
          console.error('Error adding category:', error);
        }),
        complete: () => {
          this.isSubmitting = false;
          this.EditForm.reset();
          this.selectedFiles = null;
        }
      });
    }
  }
  _loadCategories() {
    this.products = [];
    this.apiService.getProducts().subscribe((cts) => {
      console.log('Received categories:', cts); // ဒီမှာ log ကြည့်
      cts.forEach((product: ProductModel) => {
        product.images[0] = Vary.getImage(product.images[0]);
        this.products.push(product);

      });

    })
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
      cts.forEach((cat:SubcatModel) => {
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
