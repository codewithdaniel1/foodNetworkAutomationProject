## Read a saved recipe

The demo has a small original recipe and uses the same three-text-file shape as the old Nightwatch export.

    node recipe-text-tools/read-recipe.js --markdown
    node recipe-text-tools/read-recipe.js recipe-text-tools/sample --json

The script accepts `title.txt` or the original `dinnerDish.txt` alongside `ingredients.txt` and `directions.txt`.
