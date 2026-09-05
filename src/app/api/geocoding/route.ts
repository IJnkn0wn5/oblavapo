import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get("q");
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  try {
    // Обратное геокодирование:
    // координаты -> адрес
    if (lat && lon) {
      const url = new URL(
        "https://nominatim.openstreetmap.org/reverse"
      );

      url.searchParams.set("lat", lat);
      url.searchParams.set("lon", lon);
      url.searchParams.set("format", "jsonv2");

      const response = await fetch(url, {
        headers: {
          "User-Agent": "MapOSINT/1.0",
        },
      });

      if (!response.ok) {
        return NextResponse.json(
          { error: "Ошибка обратного геокодирования" },
          { status: response.status }
        );
      }

      const data = await response.json();

      return NextResponse.json(data);
    }

    // Обычный поиск:
    // текст -> место
    if (query) {
      const url = new URL(
        "https://nominatim.openstreetmap.org/search"
      );

      url.searchParams.set("q", query);
      url.searchParams.set("format", "jsonv2");
      url.searchParams.set("limit", "20");
      url.searchParams.set("addressdetails", "1");

      const response = await fetch(url, {
        headers: {
          "User-Agent": "MapOSINT/1.0",
        },
      });

      if (!response.ok) {
        return NextResponse.json(
          { error: "Ошибка поиска" },
          { status: response.status }
        );
      }

      const data = await response.json();

      return NextResponse.json(data);
    }

    return NextResponse.json(
      { error: "Необходимо указать q или lat/lon" },
      { status: 400 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Ошибка геокодирования" },
      { status: 500 }
    );
  }
}