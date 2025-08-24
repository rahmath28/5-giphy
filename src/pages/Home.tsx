import SearchBar from "@/components/ui/SearchBar";
import GifGrid from "@/components/GifGrid";
import { useState } from "react";



const Home = () => {

    // states: for to store input.. and loading state for loading and button disable or enable..
    const [query, setQuery] = useState(""); // for input search



  return (
    
    <div className="space-y-4">
        <SearchBar query={query} setQuery={setQuery} />
        <GifGrid query={query} setQuery={setQuery}/>

    </div>
  )
}

export default Home