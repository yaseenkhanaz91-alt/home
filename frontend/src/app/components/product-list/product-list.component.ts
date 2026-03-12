import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Component({ selector: 'app-product-list', template: '<div class="product-grid"><div class="product-card" *ngFor="let p of products"><h3>{{p.name}}</h3><p>${{p.price}}</p><button class="btn">Add to Cart</button></div></div>', styles: [] })
export class ProductListComponent implements OnInit {
  products: any[] = [];
  constructor(private http: HttpClient) {}
  ngOnInit() { this.http.get<any[]>('http://localhost:8080/api/products').subscribe(data => this.products = data); }
}
