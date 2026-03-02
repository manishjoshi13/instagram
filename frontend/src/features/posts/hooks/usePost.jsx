import { useContext } from "react";
import { getFeed } from "../services/post.api";
import { postContext } from "../post.context";

export  function usePost(){
    let {loading,setLoading,feed,setFeed}=useContext(postContext)
    

    const handleGetFeed=async ()=>{
        setLoading(true)
        let res=await getFeed()
        console.log(res.posts)
        setFeed(res.posts)
        setLoading(false)
        
    }
    return {loading,feed,handleGetFeed}
}