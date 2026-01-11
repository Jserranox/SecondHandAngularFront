import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout.component';
import { ProductAdminPage } from './pages/product-admin-page/product-admin-page.component';
import { ProductsAdminPage } from './pages/products-admin-page/products-admin-page.component';
import { isAdminGuard } from '@auth/guards/is-admin.guard';

export const adminRoutes: Routes = [
  {
    path: '',
    component: AdminLayout,
    canMatch: [
      isAdminGuard
    ],
    children: [
      {
        path: 'products',
        component: ProductsAdminPage
      },
      {
        path: 'products/:id',
        component: ProductAdminPage
      },
      {
        path: '**',
        redirectTo: 'products'
      }
    ]
  }
]

export default adminRoutes;
