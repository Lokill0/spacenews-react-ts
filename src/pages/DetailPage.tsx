import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";
import type { News } from "../types/news";

const DetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const [article, setArticle] = useState<News | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const { isFavorite, toggleFavorite } = useFavorites();

    useEffect(() => {
        const fetchArticleDetail = async () => {
            if (!id) return;

            try {
                setLoading(true);
                setError(null);
                const response = await fetch(
                    `https://api.spaceflightnewsapi.net/v4/articles/${id}/`
                );

                if (!response.ok) {
                    throw new Error("Articolo non trovato.");
                }

                const data: News = await response.json();
                setArticle(data);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Si è verificato un errore nel caricamento del dettaglio.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchArticleDetail();
    }, [id]);

    if (loading) {
        return <p className="status-message">Caricamento articolo...</p>;
    }

    if (error || !article) {
        return (
            <div className="container status-message error">
                <p>{error ?? "Articolo non disponibile."}</p>
                <Link to="/" className="btn" style={{ marginTop: "1rem", display: "inline-block" }}>
                    ← Torna alla Home
                </Link>
            </div>
        );
    }

    const saved = isFavorite(article.id);

    const formattedDate = new Date(article.published_at).toLocaleDateString("it-IT", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    const authorsList =
        article.authors.length > 0
            ? article.authors.map((a) => a.name).join(", ")
            : "Autore non specificato";

    return (
        <section className="container detail-page">
            <Link to="/" className="back-link">
                ← Torna alle notizie
            </Link>

            <article className="detail-card">
                <img src={article.image_url} alt={article.title} className="detail-img" />

                <div className="detail-content">
                    <div className="detail-meta">
                        <span className="badge">{article.news_site}</span>
                        <span>{formattedDate}</span>
                    </div>

                    <h1>{article.title}</h1>
                    <p className="detail-authors">
                        <strong>Autore:</strong> {authorsList}
                    </p>

                    <p className="detail-summary">{article.summary}</p>

                    <div className="detail-actions">
                        <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                        >
                            Leggi l'articolo originale ↗
                        </a>

                        <button
                            type="button"
                            onClick={() => toggleFavorite(article)}
                            className={`btn-fav ${saved ? "active" : ""}`}
                        >
                            {saved ? "★ Salvato nei preferiti" : "☆ Aggiungi ai preferiti"}
                        </button>
                    </div>
                </div>
            </article>
        </section>
    );
};

export default DetailPage;