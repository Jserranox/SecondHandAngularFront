import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';

import { FrontCardComponent } from '@products/components/front-card/front-card.component';
import { ProductsService } from '@products/services/products.service';
import { PaginationComponent } from "@shared/components/pagination.component/pagination.component";
import { PaginationService } from '../../../shared/components/pagination.component/pagination.service';

@Component({
  selector: 'app-home-page',
  imports: [FrontCardComponent, PaginationComponent],
  templateUrl: './home-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {

  private productsService = inject(ProductsService);
  public paginationService = inject(PaginationService);


  productsResource = rxResource({
    params: () => ({ page: this.paginationService.currentPage() - 1 }),
    stream: ({ params }) => {

      return this.productsService.getProducts({
        offset: params.page * 9,
       });
    }
  })

}

