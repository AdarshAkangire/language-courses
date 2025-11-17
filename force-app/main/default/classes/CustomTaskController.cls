public with sharing class CustomTaskController {

    @AuraEnabled(cacheable=true)
    public static List<Task> getTaskRecords(string accountName) {
        return [select id,Subject,Status,Priority from task where Account.Name=:accountName LIMIT 5];

    }
}