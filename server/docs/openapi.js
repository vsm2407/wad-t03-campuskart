// Swagger (OpenAPI) description of the CampusKart API. Shown at /api/docs.
// ONE endpoint is written for you as an example. Copy its shape for each endpoint you build.
// Week 4 target: 8 endpoints in total (see weekly-tasks/week-04-rest-api).

module.exports = {
  openapi: "3.0.3",
  info: {
    title: "CampusKart API",
    version: "1.0.0",
    description: "The college store API. WAD Capstone, VNRVJIET."
  },
  servers: [{ url: "http://localhost:5000" }],
  paths: {
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Is the server running?",
        responses: { 200: { description: "{ status: 'ok' }" } }
      }
    },

    // ---- Worked example (F1 · Catalogue) ----
    "/api/products": {
      get: {
        tags: ["F1 · Catalogue"],
        summary: "All products",
        parameters: [
          // F1, Week 4: add a "category" query parameter here, like this:
          // { name: "category", in: "query", schema: { type: "string", example: "BOOKS" } }
        ],
        responses: { 200: { description: "A list of products" } }
      }
      // F1: add post: { ... } here for "Add a product"
    }

    // F1: "/api/products/{id}": { get, put, delete }
    // F2: "/api/orders": { post }   (F3 adds get to the same address)
    // F3: "/api/orders/{id}/status": { put }
  }
};
