import { LightningElement , track} from 'lwc';


export default class WelcomeBanner extends LightningElement {
 name='Adarsh';
 surname='Akangire'
@track  employeeObj={
    employeeId:123,
    city:'pune'
 }

 changeCity()
 {
   this.name='Amar'
   this.surname='Mantry'
    this.employeeObj.city='Hydrabad'
 }

}