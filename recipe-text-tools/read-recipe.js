const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const format = args.find(value => value.startsWith('--'));
const folder = args.find(value => !value.startsWith('--')) || path.join(__dirname, 'sample');

function text(dir, filename) {
  return fs.readFileSync(path.join(dir, filename), 'utf8').trim();
}
function lines(value) {
  return value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

function loadRecipe(dir) {
  const titleFile = fs.existsSync(path.join(dir, 'title.txt')) ? 'title.txt' : 'dinnerDish.txt';
  const recipe = {
    title: text(dir, titleFile),
    ingredients: lines(text(dir, 'ingredients.txt')),
    directions: lines(text(dir, 'directions.txt'))
  };
  if (!recipe.title || !recipe.ingredients.length || !recipe.directions.length) {
    throw new Error('The recipe export has an empty section');
  }
  return recipe;
}


function markdown(recipe) {
  return [
    '# ' + recipe.title,
    '',
    '## Ingredients',
    ...recipe.ingredients.map(line => '- ' + line),
    '',
    '## Directions',
    ...recipe.directions.map((line, index) => (index + 1) + '. ' + line)
  ].join('\n');
}

const recipe = loadRecipe(folder);
if (format === '--json') {
  console.log(JSON.stringify(recipe, null, 2));
} else if (format === '--markdown') {
  console.log(markdown(recipe));
} else {
  console.log(recipe.title);
  console.log(recipe.ingredients.join('\n'));
  console.log(recipe.directions.join('\n'));
}
