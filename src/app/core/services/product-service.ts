import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProductRes, IProductsRes } from '../models/product.model';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private _http:HttpClient){}
private apiURL = environment.apiURL + 'products';
  getProducts() {
  return this._http.get<IProductsRes>(this.apiURL + '?t=' + Date.now());
}

  getProductDeails(slug:string){
    return this._http.get<IProductRes>(this.apiURL + '/' + slug)
  }
  getProductById(id: string) {
    return this._http.get<IProductRes>(`${this.apiURL}/id/${id}`);
  }

  getRelatedProducts(slug:string){
    return this._http.get<IProductsRes>(this.apiURL + '/related/' + slug)
  }
  addProduct(data: any) {
  return this._http.post(this.apiURL, data);
}
updateProduct(id: string, data: any) {
  const payload = data instanceof FormData ? data : {
    name: data.name,
    desc: data.desc,
    price: data.price,
    stock: data.stock,
    slug: data.slug
  };

  return this._http.put(`${this.apiURL}/${id}`, payload);
}
deleteProduct(id: string) {
  return this._http.delete(`${this.apiURL}/${id}`);
}
}
