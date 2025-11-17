import { LightningElement } from 'lwc';

export default class Lwc_helloWorld extends LightningElement {
    Messaage='Welcome to the first aura application'
     Name=''
     num1;
     num2;
     addition;


     emplyeeNames=['Adarsh','Amar','gulshan','Yash'];

     employeeList=[
     {employeeId:121,name:'Adarsh',city:'pune', email:'adarshakangire97@gmail.com',phone:'838323421'},
       {employeeId:122,name:'Amar',city:'Hydrabad',email:'amar45@gmail.com',phone:'838323423'},
         {employeeId:123,name:'Gulshan',city:'Latur',email:'gulshan23@gmail.com',phone:'838323433'}

     ]
     handleChange(event)
     {
        this.Name=event.target.value
     }

     getValue(event)
     {

    if(event.target.name=='num1')
    {
      this.num1=parseInt(event.target.value)
    }
    else
    {
      this.num2=parseInt(event.target.value)
    }
     
     }
     calculate()
     {
      this.addition=this.num1+this.num2;

     }



    
}