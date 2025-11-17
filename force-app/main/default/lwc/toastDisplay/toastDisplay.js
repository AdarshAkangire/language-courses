import { LightningElement } from 'lwc';
import createAccount from '@salesforce/apex/AccountCustomController.createAccountRecord';
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { NavigationMixin } from 'lightning/navigation';

export default class ToastDisplay extends NavigationMixin(LightningElement) {

    accountName;
getAccountName(event)
{
this.accountName=event.target.value
}

createAccount()
{
    this.asyncImperativeCall()
}

asyncImperativeCall()
{
    if(this.accountName!=null)
    {
    createAccount({accountName:this.accountName})
    .then((data)=>{
        console.log('Account data'+JSON.stringify(data))
     this.showToastNotification('success','Account has been Created Successfully','success')
      this[NavigationMixin.Navigate]({
        type: 'standard__recordPage',
        attributes:
        {
            recordId:data.Id,
            objectApiName:'Account',
            actionName:'view'
        }
     })

    })
    .catch((error)=>
    {
        this.showToastNotification('error','something went wrong'+''+error.message,'error')
    })
 }
  else
  {
    this.showToastNotification('error','Please enter account name','error')
  }
}

showToastNotification(title,message,varient)
{
    const event=new ShowToastEvent({
        title:title,
        message:message,
        variant:varient,
       
    })
    this.dispatchEvent(event);

}
   
}