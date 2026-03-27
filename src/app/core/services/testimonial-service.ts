import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import {
  ISubmitTestimonialPayload,
  ITestimonialRes,
  ITestimonialsRes,
  TTestimonialStatus,
} from '../models/testimonial.model';

@Injectable({ providedIn: 'root' })
export class TestimonialService {
  private readonly base = environment.apiURL + 'testimonials';

  constructor(private _http: HttpClient) {}

  getApproved() {
    return this._http.get<ITestimonialsRes>(`${this.base}/public`);
  }

  submit(payload: ISubmitTestimonialPayload) {
    return this._http.post<ITestimonialRes>(this.base, payload);
  }

  getAllForAdmin() {
    return this._http.get<ITestimonialsRes>(this.base);
  }

  updateStatus(id: string, status: TTestimonialStatus) {
    return this._http.patch<ITestimonialRes>(`${this.base}/${id}/status`, { status });
  }
}
