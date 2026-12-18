export default async (request) => {
  try {
    const url = new URL(request.url);

    const query = url.searchParams.get("q");
    const type = url.searchParams.get("type") || "s";

    // ===========================
    // CHECK SEARCH QUERY
    // ===========================

    if (!query) {
      return new Response(
        JSON.stringify({
          Response: "False",
          Error: "Missing search query",
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
    }

    // ===========================
    // CHECK SEARCH TYPE
    // ===========================

    if (!["s", "t"].includes(type)) {
      return new Response(
        JSON.stringify({
          Response: "False",
          Error: "Invalid search type",
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
    }

    // ===========================
    // GET API KEY
    // ===========================

    const apiKey = process.env.OMDB_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({
          Response: "False",
          Error: "API key is not configured",
        }),
        {
          status: 500,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
    }

    // ===========================
    // OMDb API URL
    // ===========================

    const omdbUrl =
      `https://www.omdbapi.com/?apikey=${encodeURIComponent(apiKey)}` +
      `&${type}=${encodeURIComponent(query)}`;

    // ===========================
    // CALL OMDb API
    // ===========================

    const response = await fetch(omdbUrl);

    const data = await response.json();

    // ===========================
    // RETURN RESPONSE
    // ===========================

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("OMDb Function Error:", error);

    return new Response(
      JSON.stringify({
        Response: "False",
        Error: "Server error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
};
