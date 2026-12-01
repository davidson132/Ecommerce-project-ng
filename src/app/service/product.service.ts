import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Product } from "../model/product";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor() {}

  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('/api/product');
  }
}