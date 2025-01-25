import axios from "axios"


const baseUrl = "https://jsonplaceholder.typicode.com/"

async function ApiCall(url, inputData) {

    const response = await axios.get(baseUrl + "" + url, inputData).then((r) => r.data).catch((e) => console.log(e))
    return response
}

export { ApiCall }