import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import ACCOUNT_NAME   from '@salesforce/schema/Account.Name';
import  ACCOUNT_PHONE  from '@salesforce/schema/Account.Phone';
import  ACCOUNT_TYPE  from '@salesforce/schema/Account.Type';
import  ACCOUNT_INDUSTRY  from '@salesforce/schema/Account.Industry';

export default class LoadRecordWithWire extends LightningElement {
    @api recordId;
    fields = [ACCOUNT_NAME, ACCOUNT_PHONE, ACCOUNT_TYPE, ACCOUNT_INDUSTRY];

      @wire(getRecord, { recordId: '$recordId', fields: '$fields' }) accountVar

    get accountName() {
        return getFieldValue(this.accountVar.data, ACCOUNT_NAME);
    }

    get accountPhone() {
        return getFieldValue(this.accountVar.data, ACCOUNT_PHONE);
    }

    get accountType() {
        return getFieldValue(this.accountVar.data, ACCOUNT_TYPE);
    }

    get accountIndustry() {
        return getFieldValue(this.accountVar.data, ACCOUNT_INDUSTRY);
    }
}
