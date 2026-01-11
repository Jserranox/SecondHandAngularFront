import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AdminProductsTable } from "@admin/components/admin-products-table/admin-products-table.component";
import { ProductsService } from '@products/services/products.service';
import { PaginationService } from '@shared/components/pagination.component/pagination.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaginationComponent } from "@shared/components/pagination.component/pagination.component";

@Component({
  selector: 'app-products-admin-page',
  imports: [AdminProductsTable, PaginationComponent],
  templateUrl: './products-admin-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsAdminPage {

  private productService = inject(ProductsService);
  public PaginationService = inject(PaginationService);

  productsPerPage = signal(10);

  adminProductsResource = rxResource({
    params: () => ({
      page: this.PaginationService.currentPage() - 1,
      limit: this.productsPerPage()
    }),
    stream: ({ params }) => {

      return this.productService.getProducts({
        offset: params.page * 9,
        limit: this.productsPerPage()
      })
    }
  })

}
