import React from "react"
import { fetchGifs } from "@/lib/giphy"


interface Props{
    query:string ,
}

const GifGrid = ({query }:Props) => { // function ku props idiyum use pannalam , like searchbar maariyum use pannalam.

    // to store fetched gif..
    const [gifs, setGifs] =React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(false);
    React.useEffect(() =>{
        
        const getGifs = async() =>{

            setLoading(true);

           try{
             const res = await fetchGifs(query); //kedacha data va update.
             setGifs(res);

           }catch(err){
            console.log("Eroor fetching gifs", err)
           }finally{
            setLoading(false);
         
           }

        } 
        getGifs()
    },[query])

    if(loading) return <p>Loading Gifs...</p>

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 ">
        {gifs.map((gif) => (
            <img key={gif.id} src={gif.images.fixed_height.url} alt="" />
        ))}
    </div>
  )
}

export default GifGrid