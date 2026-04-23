import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from "react";
import CharacterCard from "../../components/characters/CharacterCard";

export default function CharactersListPage() {

    const [characters, setCharacters] = useState([])
    const [page, setPage] = useState(1)

    function fetchCharacters(currentPage) {
        axios.get(`https://rickandmortyapi.com/api/character?page=${currentPage}`)
            .then(response => setCharacters(response.data.results))
            .catch(error => console.error("Errore nel caricamento dei dati dei personaggi ", error))
    }

    useEffect(() => {
        fetchCharacters(page)
    }, [page])

    function goPrev() {
        setPage(page - 1)
    }

    function goNext() {
        setPage(page + 1)
    }

    return (
        <div className="container">
            <h1>Rick & Morty - Wiki</h1>

            <div className="pagination">
                <button className="btn btn-secondary" onClick={goPrev}>Prev page</button>
                <button className="btn btn-secondary" onClick={goNext}>Next page</button>
            </div>

            <div className="characters">
                {
                    characters.map((character) => (
                        <CharacterCard character={character} key={character.id} />
                    ))
                }
            </div>
        </div>
    );
}
