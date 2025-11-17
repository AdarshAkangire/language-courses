public with sharing class ApexUseCase23 {
    public ApexUseCase23(String queueName) {

        if(queueName!=null)
        {
List<Case> caseList=[select id, origin, priority from case where origin='web' AND priority='High'];
List<Group> groupList=[select id from Group where type='Queue' AND developerName=:queueName];
if(groupList.size()>0)
{
List<case> updatedList=new List<case>();
for(case caseRecod:caseList)
{
    caseRecod.OwnerId=groupList[0].id;
    updatedList.add(caseRecod);

}
update updatedList;   
}
}
}  
}


00GgL000003rh6lUAA
00GgL000003rsYPUAY