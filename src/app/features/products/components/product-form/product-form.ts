import { Component, ElementRef, output, viewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-form',
  styles: ``,
  templateUrl: './product-form.html',
})
export class ProductForm {

  readonly input = viewChild<ElementRef<HTMLInputElement>>('input')

  readonly productName = output<string>()

  handleSubmit(e:Event){
    e.preventDefault()
    const productName = this.input()?.nativeElement.value
    console.log(productName);
  }
}
