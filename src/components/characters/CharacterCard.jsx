import { Link } from "react-router-dom";


const CharacterCard = ({ character }) => {

    return (
        <div className="character" key={character.id}>
            <div className="character-image">
                <img src={character.image} alt={character.name} />
            </div>
            <div className="character-info">
                <p className="character-name">{character.name}</p>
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