import { Category } from "../category/category";
import { ChildcatModel, SubcatModel } from "./cateogries";
import { tagModel } from "./tag";

export interface ProductModel{
    id:number;
    name:string;
    price:number;
    images:string[];
    category:Category
    subcat:SubcatModel
    childcat:ChildcatModel
    tag:tagModel
    description:string
}