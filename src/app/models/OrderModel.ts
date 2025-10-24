export interface orderModel{
orderItems: any;
    id:number;
    total:number;
    buyerId:number;
    buyerName:string
}
export interface Orderitem{
    id:number;
    count:number;
    name:string;
    price:number;
    images:string[];
    productId:number;
}