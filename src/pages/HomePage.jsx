import { Link } from "react-router-dom"
import CharacterCard from "../components/characters/CharacterCard"

export default function HomePage({ favorites, characters, addFavorite, removeFavorite, isFavorite }) {

    const favoriteCharacters = characters.filter(character => favorites.includes(character.id))

    return (
        <div className="home-page">
            <h2>Benvenuto nella wiki di Rick & Morty!</h2>
            <p>Qui puoi trovare informazioni sui personaggi della serie.</p>

            <Link to="/characters" className="btn btn-primary"> Vai alla lista dei personaggi
            </Link>

            <h3>I tuoi personaggi preferiti</h3>
            {
                favoriteCharacters.length === 0 ?
                    (<p> Non hai ancora aggiunto personaggi ai preferiti</p>)
                    :
                    (<div className="characters">
                        {
                            favoriteCharacters.map(character => (
                                <CharacterCard
                                    key={character.id}
                                    character={character}
                                    addFavorite={addFavorite}
                                    removeFavorite={removeFavorite}
                                    isFavorite={isFavorite}
                                />
                            ))
                        } </div>)
            }
        </div>
    )
}