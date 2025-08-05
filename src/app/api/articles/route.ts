// src/app/api/articles/route.ts
import { NextResponse } from "next/server";

const DRUPAL_BASE_URL =
  "https://master-4dwkbusla1dsusz49req4cxec83pnwdi.tugboatqa.com";

export async function GET() {
  try {
    const response = await fetch(`${DRUPAL_BASE_URL}/jsonapi/node/article`, {
      headers: {
        Accept: "application/vnd.api+json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching articles:", error);
    return NextResponse.json(
      { error: "Failed to fetch articles from Drupal" },
      { status: 500 }
    );
  }
}
