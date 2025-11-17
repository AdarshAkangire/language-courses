import { LightningElement } from 'lwc';
import getContactRecords from '@salesforce/apex/CustomContactController.getContactRecords';

export default class SearchContactByImperativeApexCall extends LightningElement {

    columns = [
  { label: 'ID', fieldName: 'Id', type: 'text' },
  { label: 'First Name', fieldName: 'FirstName', type: 'text' },
  { label: 'Last Name', fieldName: 'LastName', type: 'text' },
  { label: 'Phone', fieldName: 'Phone', type: 'phone' },
  { label: 'Email', fieldName: 'Email', type: 'email' },
  { label: 'Department', fieldName: 'Department', type: 'text' },
];


hasRecords=false


    searchedData;
    errorMessage;
    searchKey;


    handleChange(event)
    {
        this.searchKey=event.target.value
    }
   searchContactRecords()
   {
    getContactRecords({searchName:this.searchKey}).then((data)=>
    {

        this.hasRecords=true
        this.searchedData=data;
        console.log(data);

    })
    .catch((error)=>
    {
        this.errorMessage=error.message;
    })
   }
   




}