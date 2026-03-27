export type TTestimonialStatus = 'pending' | 'approved' | 'ignored';

export interface ITestimonial {
  _id: string;
  name: string;
  comment: string;
  rating?: number;
  status: TTestimonialStatus;
  createdAt: string;
  updatedAt?: string;
  user?: { _id: string; name: string; email: string; role: string } | null;
}

export interface ITestimonialsRes {
  message: string;
  data: ITestimonial[];
}

export interface ITestimonialRes {
  message: string;
  data: ITestimonial;
}

export interface ISubmitTestimonialPayload {
  name: string;
  comment: string;
  rating?: number;
}
