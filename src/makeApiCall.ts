import axios from 'axios'
import {api} from "./store.tsx";

async function getAccessToken (): Promise<string> {
    const res =  await axios.patch(api+"/auth/refresh")
        .then((res) => res.data)
        .catch((error) => console.log(error))

    return res.accessToken.toString()
}

export async function makeApiCall(method: string, url: string, data: object, type?:string) {
    let accessToken = ''//await getAccessToken();

    return await axios({
        method,
        url: api+url,
        data,
        headers: {
            Authorization : `Bearer ${accessToken}`,
            "Content-Type": type==='multipart'?"multipart/form-data" :'application/json'
        }
    }).then((res)=>res.data).catch(async (error)=>{
        console.log(error)
        if(error.statusCode == 401) {
            accessToken = await getAccessToken()
            await makeApiCall(method, url, data, type)
        }
    });
}