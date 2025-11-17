import { LightningElement } from 'lwc';

export default class SimpleCalculator extends LightningElement {

    Num1=0;
    Num2=0;
    Addition;
    subResult;
    multResult;
    divResult;
    handleInput(event)
    {

        if(event.target.name=="num1")
        {
            this.Num1=event.target.value;
        }
        else
        {
            this.Num2=event.target.value;

        }
    }

    Add()
    {
        const a=parseInt(this.Num1);
        const b=parseInt(this.Num2)
        this.Addition=a+b;
       
    }

    Sub()
    {
        const a=parseInt(this.Num1);
        const b=parseInt(this.Num2)
        if(a>b)
        {
            this.subResult=a-b;
        }
        else
        {
            this.subResult=b-a;
        }
       

    }

    Mult()
    {
       
        this.multResult=parseInt(this.Num1)*(this.Num2);
       
    }
    Div()
    {
        this.divResult=parseInt(this.Num1)/(this.Num2);
       

    }

    reset()
    {
        this.Addition=null;
        this.subResult=null
        this.divResult=null
        this.multResult=null
        this.template.querySelectorAll('lightning-input').forEach(element => {
           element.value=null; 
        });
    
    }

    

}