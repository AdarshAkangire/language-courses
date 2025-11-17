import { LightningElement,api,wire} from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import Account_Name from '@salesforce/schema/Account.Name';
import getTaskRecords from '@salesforce/apex/CustomTaskController.getTaskRecords';

export default class DependentWires extends LightningElement {

@api recordId;
accountName
fields=[Account_Name]
taskList

@wire(getRecord,{recordId:'$recordId',fields:'$fields'})
fetchAccountRecord({data,error})
    {
        if(data)
        {
         console.log('Account Data'+''+JSON.stringify(data))
         this.accountName=data.fields.Name.value
        }
        else if(error)
        {

            console.log(JSON.stringify(error))
        }
        
    }

    @wire(getTaskRecords,{accountName:'$accountName'})
    getRealtedTasks({data,error})
        {
            if(data)
            {
              this.taskList=data
            }
            else if(error)
            {
                console.log(JSON.stringify(error))

            }
          
        }





}