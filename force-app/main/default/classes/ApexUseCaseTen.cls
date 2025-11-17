public class ApexUseCaseTen {
    public static String checkPlantType(String plantName) {
        String plantType = '';
        List<plant_informtion_master__mdt> plantList = [
            SELECT Id, MasterLabel, plant_type__c FROM plant_informtion_master__mdt
        ];


        if(plantName!=null)
        {
        for (plant_informtion_master__mdt plant : plantList) {
            if (plant.MasterLabel.toLowerCase() == plantName.toLowerCase()) {
                plantType = plant.plant_type__c;
                break;
            }
        }
     }

        return plantType;
    }
}
