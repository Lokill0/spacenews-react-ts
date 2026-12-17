import { Link } from "react-router-dom";
import type { News } from "../types/news";

interface ArticleCardProps {
    article: News;
    isFavorite: boolean;
    onToggleFavorite: (article: News) => void;
}

const ArticleCard = ({
    article,
    isFavorite,
    onToggleFavorite,
}: ArticleCardProps) => {
    const formattedDate = new Date(article.published_at).toLocaleDateString("it-IT", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    return (
        <article className="card">
            <div className="card-img-wrapper">
                <img src={article.image_url} alt={article.title} className="card-img" />
                <span className="badge">{article.news_site}</span>
            </div>

            <div className="card-body">
                <span className="card-date">{formattedDate}</span>
                <h2 className="card-title">{article.title}</h2>
                <p className="card-summary">{article.summary}</p>

                <div className="card-actions">
                    <Link to={`/article/${article.id}`} className="btn">
                        Leggi dettaglio →
                    </Link>

                    <button
                        type="button"
                        onClick={() => onToggleFavorite(article)}
                        className={`btn-fav ${isFavorite ? "active" : ""}`}
                    >
                        {isFavorite ? "★ Salvato" : "☆ Preferito"}
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ArticleCard;