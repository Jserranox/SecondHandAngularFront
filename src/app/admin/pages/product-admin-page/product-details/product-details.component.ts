import { ChangeDetectionStrategy, Component, inject, input, OnInit } from '@angular/core';
import { Product } from '@products/interfaces/product.interface';
import { ProductCarousel } from "@products/components/product-carousel/product-carousel.component";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';

@Component({
  selector: 'product-details',
  imports: [ProductCarousel, ReactiveFormsModule],
  templateUrl: './product-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetails implements OnInit {

  product = input.required<Product>();
  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  fb = inject(FormBuilder);

  productForm  = this.fb.group({
    title: ['', Validators.required ],
    description: ['', Validators.required ],
    slug: ['',
      [ Validators.required, Validators.pattern(FormUtils.slugPattern) ]
    ],
    price: [0, [ Validators.required, Validators.minLength(0) ]],
    stock: [0, [ Validators.required, Validators.minLength(0) ]],
    sizes: [['']],
    images: [[]],
    tags: [''],
    gender: ['men',
      [Validators.required, Validators.pattern(/men|women|kid|unisex/ )]
    ],
  })

  ngOnInit(): void {
    this.setFormValue( this.product() )
  }

  setFormValue( formLike: Partial<Product> ) {
    this.productForm.reset(formLike as any );
    this.productForm.patchValue({ tags: formLike.tags?.join(',') })
  }

  onSubmit() {
    console.log(this.productForm.value);
  }

}
