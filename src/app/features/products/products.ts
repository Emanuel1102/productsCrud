import { Component, signal } from '@angular/core';
import { Product } from './interfaces/products.interface';
import { ProductCard } from './components/product-card/product-card';
import { ProductForm } from './components/product-form/product-form';

@Component({
  imports: [ProductCard, ProductForm],
  selector: 'app-products',
  styles: ``,
  templateUrl: './products.html',
})
export class Products {

  protected readonly products = signal<Product[]>([
    {id:1, name:'Keyboard'},
    {id:2, name:'Mouse'},
    {id:3, name:'Monitor'}
  ])

  receiveIdToRemove(id:number){
    this.products.update(currentProducts=> {
      const productIndex = currentProducts.findIndex(product => product.id === id)
      currentProducts.splice(productIndex, 1)
      return currentProducts
    });
  }


}
