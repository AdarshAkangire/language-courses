public with sharing class ApexUseCaseFourth {

    public static List<String>  fetchEmailFromContacts(String accountName)
    {

        List<String> emailList= new List<String>();
        List<Account> accList =[select id, name from Account where Name=:accountName];
        if(accList.size()>0)
        {
         List<Contact> conList=[select id, email from contact where AccountId=:accList[0].id];
         if(conList.size()>0)
         {
        for(Contact con:conList)
        {
            emailList.add(con.Email);
        }
       }
        }

        return emailList;
        
    }
}