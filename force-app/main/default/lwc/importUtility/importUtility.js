import { LightningElement } from 'lwc';
import ACCOUNT_IMAGE from "@salesforce/resourceUrl/Account";
import USER_INFO from "@salesforce/user/Id"
import LOCALE from "@salesforce/i18n/locale";
import LANG from "@salesforce/i18n/lang";
import DEVICE_INFO  from "@salesforce/client/formFactor";
import CUSTOM_LABEL from "@salesforce/label/c.show_in_prod";

export default class ImportUtility extends LightningElement {

    accountImage=ACCOUNT_IMAGE
    userId=USER_INFO;
    locale=LOCALE;
    lang=LANG
    deviceInfo=DEVICE_INFO
    customLabel=CUSTOM_LABEL

    get  showProd()
    {

        return this.customLabel==true ?'Production is enabled':'Production is disabled'
    }




}