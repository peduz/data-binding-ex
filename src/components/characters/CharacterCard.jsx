import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoriteContext";


const CharacterCard = ({ character }) => {

    const { isFavorite, addFavorite, removeFavorite } = useFavorites();

    const favorite = isFavorite(character.id);

    const toggleFavorite = () => {
        favorite ? removeFavorite(character.id) : addFavorite(character.id)
    }

    return (
        <div className="character" key={character.id}>
            <div className="character-image">
                <img src={character.image} alt={character.name} />
            </div>
            <div className="character-info">
                <div className="character-name-row">
                    <span className="character-name">{character.name}</span>
                    <span className="heart-icon" onClick={toggleFavorite}>
                        {favorite ? '❤️' : '🤍'}</span>
                </div>
                <p className="character-status-origin">
                    <span className={`status-icon is-${character.status.toLowerCase()}`}></span>
                    {character.status} - {character.origin.name}
                </p>

                <Link to={`/characters/${character.id}`} className="btn btn-secondary"> Dettagli </Link>
            </div>
        </div>
    )

}


export default CharacterCard;