import { Link } from "react-router-dom";


const CharacterDetailCard = ({ character, addFavorite, removeFavorite, isFavorite }) => {

    const toggleFavorite = () => {
        isFavorite(character.id) ? removeFavorite(character.id) : addFavorite(character.id)
    }

    return (
        <div className="character-detail">

            <div className="character-name-row">
                <h2>{character.name} </h2>
                <span className="heart-icon" onClick={toggleFavorite}>
                    {isFavorite(character.id) ? '❤️' : '🤍'}
                </span>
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