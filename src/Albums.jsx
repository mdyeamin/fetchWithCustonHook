// import { useEffect, useState } from 'react';
import Album from './Album';
import useFetch from './useFetch';

const Albums = () => {
    
const albums = useFetch("https://jsonplaceholder.typicode.com/albums")
    
    return (
        <div>
            <h2>Albums: </h2>
            {
                albums.slice(25,30).map(album=>(
                    <Album key={album.id} album={album}/>
                ))
          
                
            }
        </div>
    );
};

export default Albums;