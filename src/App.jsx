import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from "react";
import './App.css';

export default function App() {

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
        <button className="pagination-btn" onClick={goPrev}>Prev page</button>
        <button className="pagination-btn" onClick={goNext}>Next page</button>
      </div>

      <div className="characters">
        {
          characters.map((character) => (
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

              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
