// src/app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { DrupalArticle } from "@/types/drupal";
import { DrupalService } from "@/lib/drupal";
import ArticleCard from "@/components/ArticleCard";
import ArticleDetail from "@/components/ArticleDetail";

export default function Home() {
  const [articles, setArticles] = useState<DrupalArticle[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<DrupalArticle | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedArticles = await DrupalService.getArticles();
      setArticles(fetchedArticles);
    } catch (err) {
      setError(
        "Failed to load articles. Please check your Drupal API connection."
      );
      console.error("Error fetching articles:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleClick = (article: DrupalArticle) => {
    setSelectedArticle(article);
  };

  const handleBackToList = () => {
    setSelectedArticle(null);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading articles from Drupal...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Connection Error
          </h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchArticles}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Drupal Headless CMS
              </h1>
              <p className="text-gray-600 mt-1">
                Powered by Next.js + TypeScript
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                🟢 API Connected
              </span>
              <span className="text-sm text-gray-500">
                {articles.length} article{articles.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedArticle ? (
          // Article Detail View
          <ArticleDetail article={selectedArticle} onBack={handleBackToList} />
        ) : (
          // Articles List View
          <>
            {articles.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📝</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  No Articles Found
                </h2>
                <p className="text-gray-600 max-w-md mx-auto">
                  No published articles are available in your Drupal CMS. Create
                  some articles in Drupal to see them here!
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onClick={() => handleArticleClick(article)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>
              Connected to:{" "}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                {process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}
              </code>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
