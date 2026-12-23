# Cosa Mangiamo?

Weekly Italian dinner planner: https://cosa-mangiamo-dinners.netlify.app

- `recipes.js`: the core recipes (4 servings each).
- `extra-recipes.js`: recipes added later from Instagram pastes and "Find me recipes" requests.
- `index.html`: the page (picks, .ics calendar, shopping list, Netlify forms `weekly-menu` and `recipe-inbox`).
- `scripts/build-recipe-pages.mjs`: runs on each deploy and builds `/recipes/<id>/`, `/recipes/` and `sitemap.xml` from the two recipe files. Recipes removed in review mode lose their page on the next deploy.

Pushes to `main` deploy to Netlify automatically.
