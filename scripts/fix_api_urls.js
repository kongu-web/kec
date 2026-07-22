const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');

function getFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFiles(filePath, fileList);
    } else if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const allFiles = getFiles(srcDir);
let modifiedCount = 0;

allFiles.forEach((filePath) => {
  let content = fs.readFileSync(filePath, 'utf-8');
  if (content.includes('http://localhost:8000')) {
    console.log(`Updating ${path.relative(srcDir, filePath)}...`);

    // Ensure API_URL declaration exists
    if (!content.includes('API_URL')) {
      const apiDecl = "\nconst API_URL = process.env.REACT_APP_API_URL || 'https://admin-backend-5wj7.onrender.com';\n";
      // Insert after imports
      const lastImportIndex = content.lastIndexOf('import ');
      if (lastImportIndex !== -1) {
        const endOfImportLine = content.indexOf('\n', lastImportIndex);
        content = content.slice(0, endOfImportLine + 1) + apiDecl + content.slice(endOfImportLine + 1);
      } else {
        content = apiDecl + content;
      }
    }

    // Replace hardcoded URLs inside string templates and fetch calls
    content = content.replace(/["']http:\/\/localhost:8000([^"']*)["']/g, (match, p1) => {
      if (p1) {
        return `\`\${API_URL}${p1}\``;
      }
      return 'API_URL';
    });

    content = content.replace(/`http:\/\/localhost:8000([^`]*)`/g, (match, p1) => {
      return `\`\${API_URL}${p1}\``;
    });

    content = content.replace(/http:\/\/localhost:8000/g, '${API_URL}');

    fs.writeFileSync(filePath, content, 'utf-8');
    modifiedCount++;
  }
});

console.log(`Successfully updated ${modifiedCount} files.`);
