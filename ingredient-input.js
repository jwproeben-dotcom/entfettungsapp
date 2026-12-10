'use strict';
// Extends the existing recipe parser without replacing the food database or diary.
(() => {
  const originalSplit = splitIngredients;
  splitIngredients = function (text) {
    // A new quantity starts a new ingredient, even without punctuation.
    // Decimal commas and multi-word food names remain intact.
    return originalSplit(text).flatMap(part => part.split(/\s+(?=\d+(?:[.,]\d+)?\s*(?:kg|ml|g|l)\s*\p{L})/iu))
      .map(part => part.trim()).filter(Boolean);
  };
  const originalRecipeForm = recipeForm;
  recipeForm = function (parts, originalText) {
    originalRecipeForm(parts, originalText);
    const hint = document.querySelector('#searchHint');
    if (hint) hint.textContent = 'Zutaten erkannt. Pr\u00fcfe Mengen und Varianten. Die N\u00e4hrwerte werden automatisch addiert.';
  };
  // Keep the existing search and entry workflow, but clarify the free-text format.
  const originalOpenSearch = openSearch;
  openSearch = function (...args) {
    originalOpenSearch(...args);
    const field = document.querySelector('#query');
    if (!field) return;
    field.placeholder = '100g Nudeln 100g Feta 50ml Tomatenso\u00dfe';
    const updateHint = () => {
      const hint = document.querySelector('#searchHint');
      if (hint && hint.textContent.includes('Trenne sie')) {
        hint.textContent = 'Mehrere Zutaten einfach hintereinander eingeben, jeweils mit Menge. Kommas sind optional.';
      }
    };
    field.addEventListener('input', updateHint);
    document.querySelector('#localSearch')?.addEventListener('click', updateHint);
    updateHint();
  };
})();
