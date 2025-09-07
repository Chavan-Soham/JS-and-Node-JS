import axios from "axios";


async function fetchFlagData() {
    try {
        const data = await axios.get("https://dogapi.dog/api/v2/breeds")
        return data
    } catch (error) {
        console.log(error)
    }
}

fetchFlagData().then((data)=> console.log(data.data)).catch((err)=> console.log(err))
