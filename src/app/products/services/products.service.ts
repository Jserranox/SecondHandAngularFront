import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { delay, Observable, of, tap } from 'rxjs';

import { environment } from '../../../environments/environment';

import { Options } from '@products/interfaces/options.interface';
import { Product, ProductsResponse } from '@products/interfaces/product.interface';

const baseUrl = environment.BaseUrl;

@Injectable({providedIn: 'root'})
export class ProductsService {

  private http = inject(HttpClient);

  private productsCache = new Map<string,ProductsResponse>();
  private productCache = new Map<string,Product>();

  getProducts(options: Options): Observable<ProductsResponse> {

    const { limit = 9, offset = 0, gender = '' } = options;
    const key = `${ limit } - ${ offset } - ${ gender }`;

    if (this.productsCache.has(key) ) {
      return of(this.productsCache.get(key)!);
    }

    return this.http.get<ProductsResponse>(`${baseUrl}/products`,{
      params: {
        limit: limit,
        offset: offset,
        gender: gender,
      }
    })
    .pipe(
      tap( (resp) => this.productsCache.set(key, resp) )
    )

  }

  getProductsByIdSlug( idSlug:string ): Observable<Product> {

    const key = `${ idSlug }`;

    if (this.productCache.has(key ) ) {
      return of(this.productCache.get(key)! );
    }

    return this.http.get<Product>(`${baseUrl}/products/${ idSlug }`)
    .pipe(
      tap( ( product ) => this.productCache.set(key, product) )
    )
  }

  getProductById( id: string ): Observable<Product> {

    const key = `${ id }`;

    if (this.productCache.has(key ) ) {
      return of(this.productCache.get(key)! );
    }

    return this.http.get<Product>(`${baseUrl}/products/${ id }`)
    .pipe(
      tap( ( product ) => this.productCache.set(key, product) )
    )

  }

}
