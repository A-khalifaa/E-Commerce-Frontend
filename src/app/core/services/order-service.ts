import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { ICreateOrderPayload, IOrderRes, IOrdersRes } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private _http: HttpClient) {}

  private apiURL = environment.apiURL + 'orders';

  createOrder(payload: ICreateOrderPayload) {
    return this._http.post<IOrderRes>(this.apiURL, payload);
  }

  getMyOrders() {
    return this._http.get<IOrdersRes>(`${this.apiURL}/my`);
  }

  getAllOrders(status?: string) {
    const query = status ? `?status=${status}` : '';
    return this._http.get<IOrdersRes>(`${this.apiURL}${query}`);
  }

  updateOrderStatus(id: string, status: string) {
    return this._http.patch<IOrderRes>(`${this.apiURL}/${id}/status`, { status });
  }

  cancelMyOrder(id: string) {
    return this._http.patch<IOrderRes>(`${this.apiURL}/${id}/cancel`, {});
  }
}
