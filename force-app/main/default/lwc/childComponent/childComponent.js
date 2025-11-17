import { LightningElement,api } from 'lwc';

export default class ChildComponent extends LightningElement {
@api productList=[]
@api productId

get productSpecifcations(){
   let product=this.productList.find(item=>item.productId==this.productId)
   return product.productSpecfication

}
}