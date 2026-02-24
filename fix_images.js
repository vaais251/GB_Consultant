const fs = require('fs');
const path = require('path');

const replacements = {
  '1643194017369-122e23b246a4': '1464822759023-fed622ff2c3b',
  '1544414574-d4ab3752e2c0': '1519681393784-d120267933ba',
  '1616785368536-bd8efb3e7ec9': '1454496522488-7a8e488e8606',
  '1589802817454-e0c406368d44': '1522163182402-834f871fd851',
  '1627883296068-07e37bf1c390': '1418065460487-3ce7c0c16362'
};

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  if (file.endsWith('globals.css')) {
      if (content.includes('@theme inline {')) {
          content = content.replace('@theme inline {', '@theme {');
          changed = true;
      }
  }

  for (const [oldId, newId] of Object.entries(replacements)) {
    if (content.includes(oldId)) {
      content = content.split(oldId).join(newId);
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(file, content);
    console.log('Fixed', file);
  }
});
