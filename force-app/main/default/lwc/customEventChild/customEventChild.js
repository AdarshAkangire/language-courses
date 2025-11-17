import { LightningElement } from 'lwc';

export default class CustomEventChild extends LightningElement {

show=false
    productList={

        productName:'Laptop',
        productPrice:'2000',
        productDescription:'Laptop For Work'
       
    }

    getProductDetails()
    {
        this.show=true
        const event=new CustomEvent('getproductdetails',{
            detail:this.productList
        })  

        this.dispatchEvent(event)
    }



   


}