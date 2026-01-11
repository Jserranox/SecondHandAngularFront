import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@products/interfaces/product.interface';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';

@Component({
  selector: 'products-table',
  imports: [ProductImagePipe, RouterLink, CurrencyPipe ],
  templateUrl: './admin-products-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminProductsTable {

  products = input.required<Product[]>();


}
