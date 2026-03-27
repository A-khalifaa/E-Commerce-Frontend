export interface IProduct{
    _id:string;
     name:string;
    desc:string;
    price:number;
    stock:number;
    imgURL:string;
    slug:string;
    category?: {
    name: string;
  };
}

export interface IProductsRes{
    message:string;
    data:IProduct[];
}

export interface IProductRes{
    message:string;
    data:IProduct;
}
