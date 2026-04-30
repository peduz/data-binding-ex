import { Link } from "react-router-dom";
import CharacterCard from "../components/characters/CharacterCard";
import { useFavorites } from "../context/FavoriteContext";

export default function HomePage({ characters }) {

    const { favorites } = useFavorites();

    const favoriteCharacters = characters.filter(character => {
        return favorites.includes(character.id)
    })

    return (
        <div className="home-page">
            <h2>Benvenuto nella wiki di Rick & Morty!</h2>
            <p>Qui puoi trovare informazioni sui personaggi della serie.</p>

            <Link to="/characters" className="btn btn-primary"> Vai alla lista dei personaggi
            </Link>

            <h3>I tuoi personaggi preferiti</h3>
            {
                favoriteCharacters.length ?
                    (<div className="characters">
                        {
                            favoriteCharacters.map(character => (
                                <CharacterCard key={character.id} character={character} />
                            ))
                        }
                    </div>)
                    :
                    (<p>Non hai ancora aggiunto personaggi ai preferiti</p>)
            }
        </div>
    )
}