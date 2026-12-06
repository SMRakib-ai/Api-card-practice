import Card from '../components/card';
import StudentCard from '../components/StudentsCard'
import {useState} from 'react';
import { useEffect } from 'react';
function Home() {
     const [heros, setHeros] = useState([]);
        useEffect(() => {
    fetch('https://alliance-sourcing-bd-admin.vercel.app/api/heros')
        .then((response) => response.json())
        .then((result) => setHeros(result))
        .catch((error) => console.error(error));
}, []);

return (
    <>
    <div className="border-2 border-black p-4 m-4">
        {heros.map((hero) => (
            <div key={hero._id}>
                <h2>{hero.title}</h2>
                <img src={hero.image} alt={hero.title} />
                <p>{hero.description}</p>
            </div>
        ))}
    </div>
        </>
        
    );
}
export default Home;