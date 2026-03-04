import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProductService } from '../../services/product-service';
import { Product } from '../../common/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
})

export class ProductList {

  products: Product[] = [];

  private service = inject(ProductService);

  ngOnInit(){
    this.listProducts();
  }

  listProducts() {
    this.service.getProductList().subscribe(
      data=>{
        this.products = data;
      }
    )
  }

}
