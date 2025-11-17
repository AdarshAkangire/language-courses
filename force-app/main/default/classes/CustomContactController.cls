public class CustomContactController {
    
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactRecords(string searchName) {

       return  [SELECT Id, FirstName, LastName, Phone, Email, Department 
 FROM Contact 
 WHERE Account.Name LIKE :('%' + searchName + '%')];

    }
}