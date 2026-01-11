import { SlicePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@products/interfaces/product.interface';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';


@Component({
  selector: 'store-front-card',
  imports: [ RouterLink, SlicePipe, ProductImagePipe ],
  templateUrl: './front-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FrontCardComponent {

 Product = input.required<Product >();

}
