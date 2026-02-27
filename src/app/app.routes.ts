import { Routes } from '@angular/router';
import { InsertProducts } from './insert-products/insert-products';
import { UpdateProducts } from './update-products/update-products';
import { Allproducts } from './allproducts/allproducts';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
    {path:"",redirectTo:"get",pathMatch:"full"},
    {path:"get",component:Allproducts},
    {path:"insert",component:InsertProducts},
    {path:"update",component:UpdateProducts},
    {path:"**",component:Notfound}
];
