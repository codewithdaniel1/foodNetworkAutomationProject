const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const folder = args[0] || path.join(__dirname, 'sample');

function text(dir, filename) {
  return fs.readFileSync(path.join(dir, filename), 'utf8').trim();
}
function loadRecipe(dir) {
      return {
        title: text(dir, 'title.txt'),
        ingredients: text(dir, 'ingredients.txt'),
        directions: text(dir, 'directions.txt')
      };
    }

const recipe = loadRecipe(folder);
console.log(recipe.title);
console.log(recipe.ingredients);
console.log(recipe.directions);
