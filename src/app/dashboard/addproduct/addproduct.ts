import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product-service';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-addproduct',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, TranslatePipe],
  templateUrl: './addproduct.html',
  styleUrl: './addproduct.css',
})
export class Addproduct {

  constructor(
    private productService: ProductService,
    private _router: Router
  ) {}


  selectedFile!: File;
  onFileSelected(event: any) {
  this.selectedFile = event.target.files[0];
  console.log(this.selectedFile);
}

  addProductForm: FormGroup = new FormGroup({
    title: new FormControl(''),
    price: new FormControl(''),
    description: new FormControl(''),
    image: new FormControl(''),
    stock: new FormControl(''),
    slug: new FormControl('')
  });

  generateSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
}

  onSubmit() {
  const formData = new FormData();

  formData.append('name', this.addProductForm.value.title);
  formData.append('price', this.addProductForm.value.price);
  formData.append('desc', this.addProductForm.value.description);
  formData.append('stock', this.addProductForm.value.stock);

  formData.append('img', this.selectedFile);

  const slug = this.generateSlug(this.addProductForm.value.title);
  formData.append('slug', slug);

  this.productService.addProduct(formData).subscribe({
    next: () => {
      this._router.navigate(['/dashboard/overview']);
    },
    error: (err) => console.log(err)
  });

}
}
