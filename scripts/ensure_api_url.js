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

allFiles.forEach((filePath) => {
  let content = fs.readFileSync(filePath, 'utf-8');
  if (content.includes('API_URL') && !content.includes('const API_URL') && !content.includes('let API_URL') && !content.includes('var API_URL')) {
    console.log(`Fixing API_URL declaration in ${path.relative(srcDir, filePath)}...`);
    const apiDecl = "const API_URL = process.env.REACT_APP_API_URL || 'https://admin-backend-5wj7.onrender.com';\n";
    content = apiDecl + content;
    fs.writeFileSync(filePath, content, 'utf-8');
  }
});

console.log("Done checking API_URL declarations.");
