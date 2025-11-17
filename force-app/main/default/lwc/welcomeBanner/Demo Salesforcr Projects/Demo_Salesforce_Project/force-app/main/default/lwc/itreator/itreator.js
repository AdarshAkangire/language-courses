import { LightningElement } from 'lwc';

export default class Itreator extends LightningElement {

    Name='Adarsh'
    cityNames=['pune','mumbai','Hydrabad','Latur']

     columns = [
    { label: 'Name', fieldName: 'name', type: 'text' },
    { label: 'City', fieldName: 'city', type: 'text' },
    { label: 'Age', fieldName: 'age', type: 'text' },
    { label: 'Salary', fieldName: 'salary', type: 'text' }
];
    employeeObj={
        name:'Adarsh',
        city:'pune',
        salary:100000,
        age:26
    }
 
    employeesInfo=[
        {id:121,name:'Adarsh',city:'pune',salary:'100000',age:'26'},
         {id:122,name:'Amar',city:'Hydraabad',salary:'300000',age:'23'},
          {id:123,name:'Gulshan',city:'Latur',salary:'200000',age:'24'},
           {id:124,name:'Yw',city:'Mumbai',salary:'400000',age:'25'}

    ]


    connectedCallback()
    {
    var x=20;
    if(true)
    {
        var x=50;
        alert('inside value is'+x);
    }
    alert('outside value is'+x);
    }

}