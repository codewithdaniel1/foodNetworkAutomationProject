const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const folder = args[0] || path.join(__dirname, 'sample');

function text(dir, filename) {
  return fs.readFileSync(path.join(dir, filename), 'utf8').trim();
}
function lines(value) {
  return value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

function loadRecipe(dir) {
      return {
        title: text(dir, fs.existsSync(path.join(dir, 'title.txt')) ? 'title.txt' : 'dinnerDish.txt'),
        ingredients: lines(text(dir, 'ingredients.txt')),
        directions: lines(text(dir, 'directions.txt'))
      };
    }

const recipe = loadRecipe(folder);
if (args[1] === '--json') {
  console.log(JSON.stringify(recipe, null, 2));
} else {
  console.log(recipe.title);
  console.log(recipe.ingredients.join('\n'));
  console.log(recipe.directions.join('\n'));
}
