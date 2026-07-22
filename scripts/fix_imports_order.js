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
const decl = "const API_URL = process.env.REACT_APP_API_URL || 'https://admin-backend-5wj7.onrender.com';";

allFiles.forEach((filePath) => {
  let content = fs.readFileSync(filePath, 'utf-8');
  if (content.startsWith(decl)) {
    console.log(`Reordering imports in ${path.relative(srcDir, filePath)}...`);
    content = content.replace(decl + "\n", "");
    
    // Find end of last import statement
    const lastImportIndex = content.lastIndexOf('import ');
    if (lastImportIndex !== -1) {
      const endOfLine = content.indexOf('\n', lastImportIndex);
      content = content.slice(0, endOfLine + 1) + "\n" + decl + "\n" + content.slice(endOfLine + 1);
    } else {
      content = decl + "\n" + content;
    }
    fs.writeFileSync(filePath, content, 'utf-8');
  }
});

console.log("Done reordering import statements.");
