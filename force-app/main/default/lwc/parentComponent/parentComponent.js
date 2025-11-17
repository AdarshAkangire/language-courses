import { LightningElement ,api} from 'lwc';

export default class ParentComponent extends LightningElement {
    @api productId=1
  @api productList=[]


   get productVarients() {
   let product=this.productList.find(item=>item.productId==this.productId);
   return product.ProductVarients;
   }
 

}