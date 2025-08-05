// src/components/ArticleDetail.tsx
import { DrupalArticle } from "@/types/drupal";
import { DrupalService } from "@/lib/drupal";

interface ArticleDetailProps {
  article: DrupalArticle;
  onBack?: () => void;
}

export default function ArticleDetail({ article, onBack }: ArticleDetailProps) {
  const formattedCreated = DrupalService.formatDate(article.attributes.created);
  const formattedChanged = DrupalService.formatDate(article.attributes.changed);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      {/* Back Button */}
      {onBack && (
        <button
          onClick={onBack}
          className="mb-6 flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          ← Back to Articles
        </button>
      )}

      {/* Article Header */}
      <header className="mb-8 pb-6 border-b border-gray-200">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {article.attributes.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center">
            📅 <span className="ml-1">Published: {formattedCreated}</span>
          </div>

          {article.attributes.changed !== article.attributes.created && (
            <div className="flex items-center">
              📝 <span className="ml-1">Updated: {formattedChanged}</span>
            </div>
          )}

          <div className="flex items-center">
            🆔{" "}
            <span className="ml-1">
              ID: {article.attributes.drupal_internal_nid}
            </span>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap gap-2 mt-4">
          {article.attributes.sticky && (
            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
              📌 Pinned Article
            </span>
          )}
          {article.attributes.promote && (
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              ⭐ Featured Article
            </span>
          )}
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            📖 {article.attributes.langcode.toUpperCase()}
          </span>
        </div>
      </header>

      {/* Article Body */}
      <div className="prose prose-lg max-w-none">
        <div
          className="text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: article.attributes.body.processed,
          }}
        />
      </div>

      {/* Article Metadata */}
      <footer className="mt-12 pt-8 border-t border-gray-200">
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Article Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Content Type:</span>
              <span className="ml-2 text-gray-600">Article</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Language:</span>
              <span className="ml-2 text-gray-600">
                {article.attributes.langcode}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Status:</span>
              <span className="ml-2 text-gray-600">
                {article.attributes.status ? "✅ Published" : "❌ Unpublished"}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Comments:</span>
              <span className="ml-2 text-gray-600">
                {article.attributes.comment.comment_count} comments
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
