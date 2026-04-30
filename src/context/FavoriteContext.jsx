import { createContext, useContext, useState } from "react";


const FavoriteContext = createContext();

const FavoriteProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([])

    const addFavorite = (characterId) => {
        setFavorites(prev => [...prev, characterId]);
    };

    const removeFavorite = (characterId) => {
        setFavorites(prev => prev.filter(id => id !== characterId))
    };

    const isFavorite = (characterId) => {
        return favorites.includes(characterId)
    }

    const value = {
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite
    };

    return (
        <FavoriteContext.Provider value={value}>
            {children}
        </FavoriteContext.Provider>
    )
}

const useFavorites = () => {
    const context = useContext(FavoriteContext);
    return context;
}

export { FavoriteProvider, useFavorites };

