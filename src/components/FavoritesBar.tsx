import { Link } from "react-router-dom";
import type { SavedNews } from "../types/news";

interface FavoritesBarProps {
    favorites: SavedNews[];
    onRemove: (id: number) => void;
}

const FavoritesBar = ({ favorites, onRemove }: FavoritesBarProps) => {
    if (favorites.length === 0) {
        return null;
    }

    return (
        <aside className="favorites-box">
            <div className="favorites-header">
                <h2>⭐ Preferiti salvati ({favorites.length})</h2>
            </div>

            <ul className="favorites-list">
                {favorites.map((item) => (
                    <li key={item.id} className="favorite-item">
                        <div className="favorite-info">
                            <span className="favorite-site">{item.news_site}</span>
                            <Link to={`/article/${item.id}`} className="favorite-title">
                                {item.title}
                            </Link>
                        </div>
                        <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            className="btn-remove"
                            aria-label={`Rimuovi ${item.title} dai preferiti`}
                        >
                            ✕
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );
};

export default FavoritesBar;