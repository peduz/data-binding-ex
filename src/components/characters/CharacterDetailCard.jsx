import { Link } from "react-router-dom";


const CharacterDetailCard = ({ character }) => {
    return (
        <div className="character-detail">
            <h2>{character.name} </h2>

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