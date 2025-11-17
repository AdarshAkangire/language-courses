import { LightningElement,track } from 'lwc';

export default class LifeCycleHooks extends LightningElement {

@track employeeObj;


constructor()
{
    super();
    this.employeeObj={

        Id:12121,
        Name:'Adarsh Kaangire',
        Email:'adarshakangire@gmail.com',
        phone:'7387071811',

    }
    console.log('inside the constructor')
}

changeMail()
{
    this.employeeObj.Email='adarshakangire97@gmail.com';

}
connectedCallback()
{
    
   console.log('inside connected callback')

   
}


renderedCallback()
{
   
console.log('inside rendered call back')
}

disconnectedCallback()
{
    console.log('inside disconnected callback')
}



}