import { LightningElement,wire } from 'lwc';
import getAccountRecords from '@salesforce/apex/AccountCustomController.getAccountRecords';

export default class GetRecordsWithWire extends LightningElement {

    accountData;
    Name='ITC Infotech'
    result;
    errorMessage;
    @wire(getAccountRecords,{accountName:'$Name'})
    fetchAccountRecords({data,error})
    {

        console.log('Account Response data is')
        console.log(data);
        if(data)
        {
            console.log(JSON.stringify(data));
            this.accountData=data
              this.errorMessage = undefined;
        }
        else if(error)
        {
            
            this.errorMessage=error
            this.accountData=undefined
        }
    }


}