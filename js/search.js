/**
 * India Essential Oils — In-Browser Botanical Search Engine
 * Zero-server, 0ms latency weighted relevance search across 278 products.
 */

(function(global) {
  function searchProducts(query, options) {
    options = options || {};
    var category = options.category;
    var sort = options.sort || "relevance"; // relevance | popularity | name
    var limit = options.limit || 50;

    var catalog = global.PRODUCTS_CATALOG || [];
    if (!catalog.length) return [];

    // Filter by category if requested
    var filtered = catalog;
    if (category && category !== "ALL") {
      var normCat = category.toUpperCase().replace(/-/g, "_");
      filtered = catalog.filter(function(p) {
        return p.category === category || p.categorySlug === category || p.category === normCat;
      });
    }

    var q = (query || "").trim().toLowerCase();
    if (!q) {
      var results = filtered.slice();
      if (sort === "name") {
        results.sort(function(a, b) { return a.name.localeCompare(b.name); });
      } else {
        // default relevance/popularity
        results.sort(function(a, b) { return b.popularityScore - a.popularityScore; });
      }
      return results.slice(0, limit);
    }

    var terms = q.split(/\s+/).filter(Boolean);
    var scored = [];

    for (var i = 0; i < filtered.length; i++) {
      var product = filtered[i];
      var nameLower = product.name.toLowerCase();
      var botLower = (product.botanicalName || "").toLowerCase();
      var descLower = (product.description || "").toLowerCase();
      var specLower = (product.shortSpec || "").toLowerCase();
      var catLower = (product.categoryName || "").toLowerCase() + " " + (product.category || "").toLowerCase().replace(/_/g, " ");

      var textScore = 0;
      var matchesAllTerms = true;

      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        var termMatched = false;

        if (nameLower.startsWith(term)) {
          textScore += 100;
          termMatched = true;
        } else if (nameLower.indexOf(term) !== -1) {
          textScore += 60;
          termMatched = true;
        }

        if (botLower.indexOf(term) !== -1) {
          textScore += 50;
          termMatched = true;
        }

        if (catLower.indexOf(term) !== -1) {
          textScore += 30;
          termMatched = true;
        }

        if (specLower.indexOf(term) !== -1) {
          textScore += 25;
          termMatched = true;
        }

        if (descLower.indexOf(term) !== -1) {
          textScore += 15;
          termMatched = true;
        }

        if (!termMatched) {
          matchesAllTerms = false;
          break;
        }
      }

      if (matchesAllTerms && textScore > 0) {
        var totalScore = textScore + (product.popularityScore || 50) * 0.2;
        scored.push({
          product: product,
          textScore: textScore,
          totalScore: totalScore
        });
      }
    }

    if (sort === "name") {
      scored.sort(function(a, b) { return a.product.name.localeCompare(b.product.name); });
    } else if (sort === "popularity") {
      scored.sort(function(a, b) { return b.product.popularityScore - a.product.popularityScore; });
    } else {
      // Default: relevance
      scored.sort(function(a, b) { return b.totalScore - a.totalScore; });
    }

    return scored.slice(0, limit).map(function(item) {
      return item.product;
    });
  }

  global.BotanicalSearch = {
    search: searchProducts
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { searchProducts: searchProducts };
  }
})(typeof window !== "undefined" ? window : globalThis);

