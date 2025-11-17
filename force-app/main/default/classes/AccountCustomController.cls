public with sharing class AccountCustomController {
    
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountRecords(string accountName) {

    return [select id,Name,Phone,Rating from Account  where Name=:accountName LIMIT 1];

    }

     @AuraEnabled()
    public static Account createAccountRecord(string accountName)
    {
        Account acc=new Account(Name=accountName);
        try {
            insert acc;

            
        } catch (Exception e) {
           system.debug(e.getMessage());
        }
            return acc;
        
    }
}