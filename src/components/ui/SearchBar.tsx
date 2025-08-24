// 7OQMyKqnRCRF7pf669wy6VTS4HZ5tbdO : gif api key

import { Input } from "@/components/ui/input"


interface Props{
    query:string,
    setQuery:(value:string) => void,

}

const SearchBar:React.FC<Props> = ( {query, setQuery}) => { // function ku props usage way like this and also can use like grid

    const handleChange =(e:React.ChangeEvent<HTMLInputElement>) =>{ // onchnage event ku type script way of usage..

        setQuery(e.target.value);
    }

    return (
        <div className="space-y-4">
            <Input
                placeholder="seach gifs.. ( eg: happy, angry )"
                className="text-center"
                onChange={handleChange}
                value={query} />
        </div>
    )
}

export default SearchBar