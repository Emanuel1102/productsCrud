import { Service, signal } from '@angular/core';
import { Product } from '../interfaces/products.interface';

@Service()
export class ProductsService {

    readonly products = signal<Product[]>([
        {id:1, name:'mouse'},
        {id:2, name:'teclado'},
        {id:3, name:'monitor'}
    ])

    removeProduct(id:number){
        this.products.update(currentProducts=> {
            const productIndex = currentProducts.findIndex(product => product.id === id)
            currentProducts.splice(productIndex, 1)
            return currentProducts
        });
    }

    addProduct(newProduct:Product){
        this.products.update(currentProducts => [...currentProducts, newProduct])
    }

}
