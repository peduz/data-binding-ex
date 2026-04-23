import { BrowserRouter, Route, Routes } from "react-router-dom"
import DefaultLayout from "./layout/DefaultLayout"
import CharacterDetailPage from "./pages/characters/CharacterDetailPage"
import CharactersListPage from "./pages/characters/CharactersListPage"
import HomePage from './pages/HomePage'

const App = () => {

  return (
    <BrowserRouter>
      <Routes>
        <Route Component={DefaultLayout}>
          <Route index element={<HomePage />} />
          <Route path="/characters" >
            <Route index element={<CharactersListPage />} />
            <Route path=":id" element={<CharacterDetailPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter >
  )
}

export default App;