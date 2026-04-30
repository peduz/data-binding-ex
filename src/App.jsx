import axios from "axios"
import { useEffect, useState } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import DefaultLayout from "./layout/DefaultLayout"
import CharacterDetailPage from "./pages/characters/CharacterDetailPage"
import CharactersListPage from "./pages/characters/CharactersListPage"
import HomePage from './pages/HomePage'

const App = () => {
  const [favorites, setFavorites] = useState([])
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

  const addFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev : [...prev, id]))
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((favId) => favId !== id))
  };

  const isFavorite = id => favorites.includes(id);

  return (
    <BrowserRouter>
      <Routes>
        <Route Component={DefaultLayout}>

          <Route index element={<HomePage
            characters={characters}
            favorites={favorites}
            addFavorite={addFavorite}
            removeFavorite={removeFavorite}
            isFavorite={isFavorite}
          />}
          />

          <Route path="/characters" >
            <Route index
              element={<CharactersListPage
                characters={characters}
                goPrev={goPrev}
                goNext={goNext}
                addFavorite={addFavorite}
                removeFavorite={removeFavorite}
                isFavorite={isFavorite}
              />}
            />
            <Route path=":id" element={<CharacterDetailPage
              addFavorite={addFavorite}
              removeFavorite={removeFavorite}
              isFavorite={isFavorite}
            />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter >
  )
}

export default App;