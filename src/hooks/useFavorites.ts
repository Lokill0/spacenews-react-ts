import { useEffect, useState } from "react";
import type { News, SavedNews } from "../types/news";

const STORAGE_KEY = "spacenews_favorites";

const loadInitialFavorites = (): SavedNews[] => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as SavedNews[]) : [];
    } catch {
        return [];
    }
};

export const useFavorites = () => {
    const [favorites, setFavorites] = useState<SavedNews[]>(loadInitialFavorites);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        } catch {
            // Ignora eventuali errori di storage pieno o bloccato
        }
    }, [favorites]);

    const isFavorite = (id: number): boolean => {
        return favorites.some((item) => item.id === id);
    };

    const toggleFavorite = (article: News): void => {
        setFavorites((prev) => {
            const exists = prev.some((item) => item.id === article.id);
            if (exists) {
                return prev.filter((item) => item.id !== article.id);
            }

            // Costruiamo un oggetto esattamente del tipo SavedNews
            const savedItem: SavedNews = {
                id: article.id,
                title: article.title,
                news_site: article.news_site,
            };

            return [...prev, savedItem];
        });
    };

    const removeFavorite = (id: number): void => {
        setFavorites((prev) => prev.filter((item) => item.id !== id));
    };

    return {
        favorites,
        isFavorite,
        toggleFavorite,
        removeFavorite,
    };
};