import { LightningElement, api} from 'lwc';

export default class ChildSearchComponent extends LightningElement {

    @api usersList=[];
    searchKey=''

    handleChange(event)
    {
    this.searchKey=event.target.value
    }

   @api  getUsersRecords()
    {
        let filterRecord;
       filterRecord=this.usersList.filter(item=>item.name.toLowerCase().includes(this.searchKey.toLowerCase()))
       return filterRecord;

    }


}