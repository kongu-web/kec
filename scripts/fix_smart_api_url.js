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
const smartApiDefinition = "((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'))";

let count = 0;
allFiles.forEach((filePath) => {
  let content = fs.readFileSync(filePath, 'utf-8');
  let original = content;

  // Replace old smartFallback variations
  content = content.replace(/process\.env\.REACT_APP_API_URL\s*\|\|\s*\(typeof window !== 'undefined' && \(window\.location\.hostname === 'localhost' \|\| window\.location\.hostname === '127\.0\.0\.1'\) \? 'http:\/\/localhost:8000' : 'https:\/\/api\.kongu\.edu'\)/g, smartApiDefinition);
  
  // Replace process.env.REACT_APP_API_URL || "http://localhost:8000"
  content = content.replace(/process\.env\.REACT_APP_API_URL\s*\|\|\s*['"]http:\/\/localhost:8000['"]/g, smartApiDefinition);

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    count++;
  }
});

console.log(`Updated ${count} files across KEC src.`);
