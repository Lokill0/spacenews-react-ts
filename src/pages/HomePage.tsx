import { useEffect, useState } from "react";
import ArticleCard from "../components/ArticleCard";
import FavoritesBar from "../components/FavoritesBar";
import { useFavorites } from "../hooks/useFavorites";
import type { ArticlesResponse, News } from "../types/news";

const API_URL = "https://api.spaceflightnewsapi.net/v4/articles/?limit=12";

const HomePage = () => {
    const [articles, setArticles] = useState<News[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const { favorites, isFavorite, toggleFavorite, removeFavorite } = useFavorites();

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Errore nel recupero delle notizie.");
                }

                const data: ArticlesResponse = await response.json();
                setArticles(data.results);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Si è verificato un errore imprevisto.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    if (loading) {
        return <p className="status-message">Caricamento notizie in corso...</p>;
    }

    if (error) {
        return <p className="status-message error">{error}</p>;
    }

    return (
        <section className="container">
            <div className="hero">
                <h1>Ultime notizie dallo spazio</h1>
                <p>Esplora gli articoli aggiornati in tempo reale con React e TypeScript.</p>
            </div>

            <FavoritesBar favorites={favorites} onRemove={removeFavorite} />

            <div className="grid">
                {articles.map((article) => (
                    <ArticleCard
                        key={article.id}
                        article={article}
                        isFavorite={isFavorite(article.id)}
                        onToggleFavorite={toggleFavorite}
                    />
                ))}
            </div>
        </section>
    );
};

export default HomePage;