export interface CatModel{
   id:  number; // 
    image:string;
    name:string;
    subcats:SubcatModel[];
}

export interface SubcatModel{
    id:number;
    image:string;
    name:string;
    catId:number;
    childcats:ChildcatModel[];
}

export interface ChildcatModel{
    id:number;
    image:string;
    name:string;
    subcatId:number;
}