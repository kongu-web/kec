import os
import glob

def replace_in_files():
    base_dir = r"c:\KEC2\KEC\src\components\Departments"
    # Find all .jsx files recursively
    jsx_files = glob.glob(os.path.join(base_dir, "**", "*.jsx"), recursive=True)
    
    target_str = "<p>{autoData.labs[selectedLab].detail}</p>"
    replacement_str = "<p dangerouslySetInnerHTML={{ __html: autoData.labs[selectedLab].detail }}></p>"
    
    count = 0
    for file_path in jsx_files:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
            
        if target_str in content:
            new_content = content.replace(target_str, replacement_str)
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Updated: {os.path.basename(file_path)}")
            count += 1
            
    print(f"\nDone! Successfully updated {count} files.")

if __name__ == "__main__":
    replace_in_files()
