import { Link } from "react-router-dom";


const CharacterCard = ({ character, addFavorite, removeFavorite, isFavorite }) => {

    const toggleFavorite = () => {

        if (isFavorite(character.id)) {
            removeFavorite(character.id)
        } else {
            addFavorite(character.id)
        }

        //isFavorite(character.id) ? removeFavorite(character.id) : addFavorite(character.id)
    }

    return (
        <div className="character" key={character.id}>
            <div className="character-image">
                <img src={character.image} alt={character.name} />
            </div>
            <div className="character-info">
                <div className="character-name-row">
                    <span className="character-name">{character.name}</span>

                    <span onClick={toggleFavorite} className="heart-icon">
                        {isFavorite(character.id) ? '❤️' : '🤍'}
                    </span>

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