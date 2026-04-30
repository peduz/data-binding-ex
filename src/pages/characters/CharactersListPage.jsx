import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import CharacterCard from "../../components/characters/CharacterCard";

export default function CharactersListPage({ characters, goPrev, goNext, addFavorite, removeFavorite, isFavorite }) {

    return (
        <div className="container">
            <div className='back-button'>
                <Link to="/" className='btn btn-primary'> Torna alla home</Link>
            </div>

            <div className="pagination">
                <button className="btn btn-secondary" onClick={goPrev}>Prev page</button>
                <button className="btn btn-secondary" onClick={goNext}>Next page</button>
            </div>

            <div className="characters">
                {
                    characters.map((character) => (
                        <CharacterCard character={character} key={character.id}
                            addFavorite={addFavorite}
                            removeFavorite={removeFavorite}
                            isFavorite={isFavorite}
                        />
                    ))
                }
            </div>
        </div>
    );
}
