import axios from "axios";
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import CharacterDetailCard from '../../components/characters/CharacterDetailCard';


const CharacterDetailPage = ({ addFavorite, removeFavorite, isFavorite }) => {
    const { id } = useParams();

    const [character, setCharacter] = useState();

    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`https://rickandmortyapi.com/api/character/${id}`)
            .then(({ data }) => setCharacter(data))
            .catch(() => { navigate('/characters') })
    }, [id, navigate])

    return (
        <div className="container">
            {
                character ? (
                    <CharacterDetailCard character={character}
                        addFavorite={addFavorite}
                        removeFavorite={removeFavorite}
                        isFavorite={isFavorite}
                    />
                ) :
                    (
                        <p className="loader">Loading...</p>
                    )
            }
        </div>
    )
}

export default CharacterDetailPage;