import Axios from 'axios'

let api=Axios.create({
    baseURL:process.env.NEXT_PUBLIC_API_URL,
    headers:{
        "Content-Type":"application/json"
    }
})

export default api