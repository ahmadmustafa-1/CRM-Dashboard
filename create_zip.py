import os
import zipfile

def make_zip():
    project_dir = "c:\\Users\\Administrator\\Desktop\\CRM Dashboard"
    # Output directly to the Desktop
    desktop_dir = "c:\\Users\\Administrator\\Desktop"
    zip_path = os.path.join(desktop_dir, "CRM_Dashboard.zip")
    
    # Remove existing zip if it exists
    if os.path.exists(zip_path):
        os.remove(zip_path)
        
    print(f"Creating new zip archive on Desktop: {zip_path}")
    
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(project_dir):
            # Prune .git and .agents folders
            dirs[:] = [d for d in dirs if d not in ['.git', '.agents']]
            for file in files:
                file_path = os.path.join(root, file)
                rel_path = os.path.relpath(file_path, project_dir)
                
                # Exclude any zip file or zipping helper script inside source folder
                if file.endswith(".zip") or file == "create_zip.py":
                    continue
                
                zipf.write(file_path, rel_path)
                print(f"Added: {rel_path}")
                
    print(f"Zip archive compiled successfully on your Desktop: {zip_path}")

if __name__ == "__main__":
    make_zip()
