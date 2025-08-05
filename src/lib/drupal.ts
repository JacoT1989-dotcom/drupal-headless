// src/lib/drupal.ts
import axios from "axios";
import { DrupalApiResponse, DrupalArticle } from "@/types/drupal";

// Use Next.js API route instead of direct Drupal API
const API_BASE_URL = "/api";

// Create axios instance for Next.js API routes
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export class DrupalService {
  /**
   * Fetch all published articles via Next.js API route
   */
  static async getArticles(): Promise<DrupalArticle[]> {
    try {
      const response = await api.get<DrupalApiResponse>("/articles");
      return response.data.data;
    } catch (error) {
      console.error("Error fetching articles:", error);
      throw new Error("Failed to fetch articles from API");
    }
  }

  /**
   * Fetch a single article by ID
   */
  static async getArticle(id: string): Promise<DrupalArticle | null> {
    try {
      const response = await api.get<{ data: DrupalArticle }>(
        `/articles/${id}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching article ${id}:`, error);
      return null;
    }
  }

  /**
   * Format date for display
   */
  static formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  /**
   * Extract plain text from HTML content
   */
  static stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, "");
  }

  /**
   * Create excerpt from content
   */
  static createExcerpt(content: string, maxLength: number = 150): string {
    const plainText = this.stripHtml(content);
    if (plainText.length <= maxLength) {
      return plainText;
    }
    return plainText.substring(0, maxLength).trim() + "...";
  }
}
