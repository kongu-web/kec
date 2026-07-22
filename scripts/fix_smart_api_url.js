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
const smartFallback = "process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com')";

allFiles.forEach((filePath) => {
  let content = fs.readFileSync(filePath, 'utf-8');
  if (content.includes('REACT_APP_API_URL')) {
    console.log(`Updating smart API URL in ${path.relative(srcDir, filePath)}...`);
    content = content.replace(/process\.env\.REACT_APP_API_URL\s*\|\|\s*['"][^'"]+['"]/g, smartFallback);
    fs.writeFileSync(filePath, content, 'utf-8');
  }
});

console.log("Done updating smart API URL fallbacks across KEC.");
