import { LightningElement } from 'lwc';

export default class ParentLayout extends LightningElement {

      columns = [
  { label: 'ID', fieldName: 'id', type: 'number' },
  { label: 'Name', fieldName: 'name', type: 'text' },
  { label: 'Age', fieldName: 'age', type: 'number' },
  { label: 'Email', fieldName: 'email', type: 'email' }
];


      users = [
  { id: 1, name: "Arjun Sharma", age: 28, email: "arjun@example.com" },
  { id: 2, name: "Priya Singh", age: 25, email: "priya@example.com" },
  { id: 3, name: "Ravi Kumar", age: 32, email: "ravi@example.com" },
  { id: 4, name: "Sneha Patel", age: 29, email: "sneha@example.com" },
  { id: 5, name: "Amit Verma", age: 35, email: "amit@example.com" }
];

searchRecords=[]
hasRecords=false
callChildSearch()
{
  let records=[]
    records=this.template.querySelector('c-child-search-component').getUsersRecords()
    if(records.length>0)
    {
        this.hasRecords=true
        this.searchRecords=records;
    }
   
}

}