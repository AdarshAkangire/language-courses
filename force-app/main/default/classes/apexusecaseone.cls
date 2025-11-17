public  class apexusecaseone {
    public apexusecaseone() {

    }

    public static void createContactRecord(String firstName,String lastName, String email )
    {
        List<Contact> contactList=new List<Contact>();
        if(lastName!=' '|| lastName!=null)
        {
        Contact contactRecord=new Contact();
        contactRecord.FirstName=firstName;
        contactRecord.lastName=lastName;
        contactRecord.email=email;
         contactList.add(contactRecord);
       
      }
     if(contactList.size()>0)
        insert contactList;
    
        }
}