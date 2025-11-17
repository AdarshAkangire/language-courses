import { LightningElement } from 'lwc';

export default class Itrators extends LightningElement {

taskList=[

    {taskID:1,taskName:'call to the client', taskPriority:'High',taskStatus:'in progress'},
    {taskID:2,taskName:'send the email', taskPriority:'normal',taskStatus:'in progress'},
     {taskID:3,taskName:'take a follow up', taskPriority:'low',taskStatus:'in progress'}


]

}