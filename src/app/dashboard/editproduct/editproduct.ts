import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../core/services/product-service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-editproduct',
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
  templateUrl: './editproduct.html',
  styleUrl: './editproduct.css',
})
export class Editproduct implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  constructor(
    private _route: ActivatedRoute,
    private _router: Router,
    private _productService: ProductService
  ) {}

  isLoading = false;
  isSaving = false;
  errorMessage = '';
  selectedFile!: File;
  productId = '';

  editProductForm: FormGroup = new FormGroup({
    title: new FormControl(''),
    price: new FormControl(''),
    description: new FormControl(''),
    stock: new FormControl(''),
    slug: new FormControl(''),
  });

  ngOnInit(): void {
    this.productId = this._route.snapshot.paramMap.get('id') || '';
    if (!this.productId) {
      this.errorMessage = this.translate.instant('errors.missingProductId');
      this.cdr.markForCheck();
      return;
    }

    this.isLoading = true;
    this._productService.getProductById(this.productId).subscribe({
      next: (res) => {
        this.editProductForm.patchValue({
          title: res.data.name,
          price: res.data.price,
          description: res.data.desc,
          stock: res.data.stock,
          slug: res.data.slug,
        });
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('errors.loadProduct');
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.selectedFile = target.files[0];
    }
  }

  onSubmit() {
    this.errorMessage = '';
    this.isSaving = true;

    const formData = new FormData();
    formData.append('name', this.editProductForm.value.title);
    formData.append('price', this.editProductForm.value.price);
    formData.append('desc', this.editProductForm.value.description);
    formData.append('stock', this.editProductForm.value.stock);
    formData.append('slug', this.editProductForm.value.slug);
    if (this.selectedFile) {
      formData.append('img', this.selectedFile);
    }

    this._productService.updateProduct(this.productId, formData).subscribe({
      next: () => {
        this.isSaving = false;
        this._router.navigate(['/dashboard/overview']);
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('errors.updateProduct');
        this.isSaving = false;
        this.cdr.markForCheck();
      },
    });
  }
}
