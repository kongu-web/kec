const fs = require('fs');
const path = require('path');

const deptsDir = path.join(__dirname, '..', 'src', 'components', 'Departments');

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (filePath.endsWith('.jsx')) {
      let content = fs.readFileSync(filePath, 'utf-8');
      if (content.includes('NAV_ITEMS.map')) {
        console.log(`Updating tab menu filter in ${path.relative(deptsDir, filePath)}...`);
        content = content.replace(
          /NAV_ITEMS\.map/g,
          'NAV_ITEMS.filter(item => !(autoData.disabled_tabs || []).includes(item)).map'
        );
        fs.writeFileSync(filePath, content, 'utf-8');
      }
    }
  });
}

processDirectory(deptsDir);
console.log('Successfully completed updating tab menu filters.');
