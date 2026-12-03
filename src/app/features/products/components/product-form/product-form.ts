import { Component, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { Product } from '../../interfaces/products.interface';
import { ProductsService } from '../../services/products.service';

@Component({
  imports: [],
  selector: 'app-product-form',
  styles: ``,
  templateUrl: './product-form.html',
})
export class ProductForm {

  protected readonly productsService = inject(ProductsService)

  readonly input = viewChild<ElementRef<HTMLInputElement>>('input')
  readonly form = viewChild<ElementRef<HTMLFormElement>>('form')

  addProduct(e:Event){
    e.preventDefault()
    
    const productName = this.input()?.nativeElement.value

    const [lastProduct] = this.productsService.products().slice(-1)

    const newProduct:Product = {
      id: lastProduct ? lastProduct.id+1 : 1 ,
      name:productName
    }

    this.productsService.addProduct(newProduct)

    this.form()?.nativeElement.reset()

  }

}
