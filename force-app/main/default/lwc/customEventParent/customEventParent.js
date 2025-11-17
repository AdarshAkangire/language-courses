import { LightningElement } from 'lwc';

export default class CustomEventParent extends LightningElement {

    show=false
    productDetails;

    getProductDetailsFromChild(event)
    {
        this.productDetails=event.detail;
        this.productDetails!=null? this.show=true:false
    }
}