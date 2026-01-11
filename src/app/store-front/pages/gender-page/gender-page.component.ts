import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { map } from 'rxjs';
import { FrontCardComponent } from "@products/components/front-card/front-card.component";
import { PaginationComponent } from "@shared/components/pagination.component/pagination.component";
import { PaginationService } from '@shared/components/pagination.component/pagination.service';

@Component({
  selector: 'app-gender-page',
  imports: [FrontCardComponent, PaginationComponent],
  templateUrl: './gender-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenderPageComponent {

  private activatedRoute = inject(ActivatedRoute);
  private productService = inject(ProductsService);
  public paginationService = inject(PaginationService);

  gender = toSignal(
    this.activatedRoute.params.pipe(
      map(({ gender }) => gender )
    )
  );

  genderResource = rxResource({
    params: () => ({
      gender: this.gender(),
      page: this.paginationService.currentPage() - 1
    }),
    stream: ({ params }) => {

      return this.productService.getProducts({
        gender: params.gender,
        offset: params.page * 9,
      })
    }
  })

}
