import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';



@Component({
  selector: 'product-carousel',
  imports: [ProductImagePipe],
  templateUrl: './product-carousel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCarousel {

  images = input.required<string[]>()

}
