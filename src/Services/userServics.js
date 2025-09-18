import Config from "../Configurations/Config";
//import Axios from "./AxiosServices";

import axios from './AxiosServices'

//const cnfig=new Config();
const axio = new axios();
export default class userServics {

    createUser(data) {
        console.log("data: ", + data + "url: ", Config.createUser);
        return axio.post(Config.createUser, data, false);
    }

    getUserRecord() {
        console.log("Url: ", Config.GetUser);
        return axio.get(Config.GetUser, false);
    }

    SignInUser(data) {
        console.log("data: ", + data + "url: ", Config.SignInUser);
        return axio.post(Config.SignInUser,data, false);
    }

    SignUpUser(data){
        console.log("data: ", + data + "url: ", Config.createUser);
        return axio.post(Config.createUser,data, false);
    
    }
}
