import axios from 'axios'

let api=axios.create({
    baseURL:"http://localhost:3000/api/post",
    withCredentials:true
})

async function likePost(id){
    let res=await api.post(`like/${id}`)
    return res.data
}
async function unlikePost(id){
    let res=await api.post(`unlike/${id}`)
    return res.data
}

export {likePost,unlikePost}