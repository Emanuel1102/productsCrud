import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Product } from './interfaces/products.interface';
import { ProductCard } from './components/product-card/product-card';
import { ProductForm } from './components/product-form/product-form';
import { ProductsService } from './services/products.service';

@Component({
  imports: [ProductCard, ProductForm],
  selector: 'app-products',
  styles: ``,
  templateUrl: './products.html',
})
export class Products {

  protected readonly products = inject(ProductsService)


  receiveIdToRemove(id:number){
    this.products.removeProduct(id)
  }

}
