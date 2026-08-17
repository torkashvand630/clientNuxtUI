import type {PodInstance, PodZone} from "@/room/types/pod.ts";
import User from "@primeicons/vue/user";
import CreditCard from "@primeicons/vue/credit-card";
import Blank from "@primeicons/vue/blank";

const podsMenu ={
    getMenu(pod : PodInstance , zone : PodZone){
        switch(pod.type){
            case 'attendees':
                return this.user()
            case 'chat':
                return this.chat()
            default:
                return [];

        }
    },
    user(){
        let list =[]
        list=[

            {separator: true},
            {
                label: 'Notifications',
                items: [
                    {label: 'Enable notifications', icon: Blank},

                ]
            }
            ]
        return list
    },
    chat(){
        let list =[]
        list=[

            {
                label: 'Notifications',
                items: [
                    {label: 'Enable notifications', icon: Blank},

                ]
            }
        ]
        return list
    },

}
export default podsMenu;