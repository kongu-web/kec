import os, glob

dept_dir = r"c:\KEC2\kec\src\components\Departments"
files = glob.glob(os.path.join(dept_dir, "**", "*.jsx"), recursive=True)

for filepath in files:
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    original = content
    # Remove unused Papa import
    content = content.replace('import Papa from "papaparse";\n', '')
    content = content.replace("import Papa from 'papaparse';\n", '')
    # Remove unused Section import if not used active in JSX
    if "<Section" not in content or "{/* <Section" in content:
        content = content.replace('import Section from "../../HomePage/Section/Section";\n', '')
        content = content.replace("import Section from '../../HomePage/Section/Section';\n", '')
        content = content.replace('import Section from "../HomePage/Section/Section";\n', '')

    if content != original:
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Cleaned unused imports in {os.path.basename(filepath)}")

print("Department import cleaning finished!")
