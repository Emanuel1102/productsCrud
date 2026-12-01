import { Component, input } from '@angular/core';
import { Product } from '../../interfaces/products.interface';

@Component({
  imports: [],
  selector: 'app-product-card',
  styles: ``,
  templateUrl: './product-card.html',
})
export class ProductCard {

  readonly product = input.required<Product>()

}
