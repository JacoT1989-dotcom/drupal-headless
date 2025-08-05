// src/types/drupal.ts

export interface DrupalArticle {
  id: string;
  type: string;
  attributes: {
    drupal_internal_nid: number;
    drupal_internal_vid: number;
    langcode: string;
    revision_timestamp: string;
    status: boolean;
    title: string;
    created: string;
    changed: string;
    promote: boolean;
    sticky: boolean;
    default_langcode: boolean;
    revision_translation_affected: boolean;
    path: {
      alias: string | null;
      pid: number | null;
      langcode: string;
    };
    body: {
      value: string;
      format: string;
      processed: string;
      summary: string;
    };
    comment: {
      status: number;
      cid: number;
      last_comment_timestamp: number;
      last_comment_name: string | null;
      last_comment_uid: number;
      comment_count: number;
    };
  };
  relationships: {
    node_type: {
      data: {
        type: string;
        id: string;
      };
      links: {
        related: {
          href: string;
        };
        self: {
          href: string;
        };
      };
    };
    revision_uid: {
      data: {
        type: string;
        id: string;
      };
    };
    uid: {
      data: {
        type: string;
        id: string;
      };
    };
  };
  links: {
    self: {
      href: string;
    };
  };
}

export interface DrupalApiResponse {
  jsonapi: {
    version: string;
    meta: {
      links: {
        self: {
          href: string;
        };
      };
    };
  };
  data: DrupalArticle[];
  links: {
    self: {
      href: string;
    };
  };
}
