import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoriteContext";


const CharacterDetailCard = ({ character }) => {

    const { isFavorite, addFavorite, removeFavorite } = useFavorites();

    const favorite = isFavorite(character.id);

    const toggleFavorite = () => {
        favorite ? removeFavorite(character.id) : addFavorite(character.id)
    }

    return (
        <div className="character-detail">
            <div className="character-info">
                <h2>{character.name} </h2>
                <span className="heart-icon" onClick={toggleFavorite}>
                    {favorite ? '❤️' : '🤍'}</span>
            </div>

            <img src={character.image} alt={character.name} />
            <p> Status: {character.status} </p>
            <p> Species: {character.species} </p>
            <p> Origin: {character.origin.name} </p>
            <p> Location: {character.location.name} </p>

            <Link to="/characters" className="btn btn-primary"> Torna alla lista dei personaggi</Link>
        </div>
    )
}

export default CharacterDetailCard;