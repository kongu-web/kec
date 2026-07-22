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
  if (content.includes('https://admin-backend-5wj7.onrender.com')) {
    console.log(`Replacing fallback API URL in ${path.relative(srcDir, filePath)}...`);
    content = content.replace(/https:\/\/admin-backend-5wj7\.onrender\.com/g, 'http://localhost:8000');
    fs.writeFileSync(filePath, content, 'utf-8');
  }
});

console.log("Done updating API_URL fallbacks to localhost.");
