// src/components/ArticleCard.tsx
import { DrupalArticle } from "@/types/drupal";
import { DrupalService } from "@/lib/drupal";

interface ArticleCardProps {
  article: DrupalArticle;
  onClick?: () => void;
}

export default function ArticleCard({ article, onClick }: ArticleCardProps) {
  const formattedDate = DrupalService.formatDate(article.attributes.created);
  const excerpt = DrupalService.createExcerpt(
    article.attributes.body.processed,
    200
  );

  return (
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 cursor-pointer border border-gray-200"
      onClick={onClick}
    >
      {/* Article Header */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
          {article.attributes.title}
        </h2>

        <div className="flex items-center text-sm text-gray-500 space-x-4">
          <span>📅 {formattedDate}</span>
          {article.attributes.sticky && (
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
              📌 Pinned
            </span>
          )}
          {article.attributes.promote && (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
              ⭐ Featured
            </span>
          )}
        </div>
      </div>

      {/* Article Excerpt */}
      <div className="mb-4">
        <p className="text-gray-700 leading-relaxed">{excerpt}</p>
      </div>

      {/* Article Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          ID: {article.attributes.drupal_internal_nid}
        </div>

        <button className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors">
          Read More →
        </button>
      </div>
    </div>
  );
}
