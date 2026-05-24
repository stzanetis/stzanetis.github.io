import os
import re
import ast
from pathlib import Path
from typing import Dict, List, Optional, Tuple
from datetime import datetime
from PIL import Image
from PIL.ExifTags import TAGS

def get_image_metadata(image_path: str) -> Dict[str, str]:
    metadata = {
        "iso": "Unknown",
        "aperture": "Unknown",
        "shutter": "Unknown",
        "focal": "Unknown",
        "date": None
    }
    
    try:
        image = Image.open(image_path)
        exif_data = image._getexif()
        
        if not exif_data:
            return metadata
        
        # Map EXIF tag numbers to readable names
        exif_dict = {TAGS.get(tag, tag): value for tag, value in exif_data.items()}
        
        # Extract ISO
        if 'ISOSpeedRatings' in exif_dict:
            metadata["iso"] = str(exif_dict['ISOSpeedRatings'])
        elif 'ISOSpeed' in exif_dict:
            metadata["iso"] = str(exif_dict['ISOSpeed'])
        
        # Extract Aperture
        if 'FNumber' in exif_dict:
            f_number = exif_dict['FNumber']
            if isinstance(f_number, tuple):
                aperture = f_number[0] / f_number[1]
            else:
                aperture = float(f_number)
            metadata["aperture"] = f"{aperture:.1f}".rstrip('0').rstrip('.')
        
        # Extract Shutter Speed
        if 'ExposureTime' in exif_dict:
            exp_time = exif_dict['ExposureTime']
            if isinstance(exp_time, tuple):
                exp_val = exp_time[0] / exp_time[1]
            else:
                exp_val = float(exp_time)
            
            if exp_val >= 1:
                metadata["shutter"] = f"{int(exp_val)}s"
            else:
                metadata["shutter"] = f"1/{int(1/exp_val)}s"
        
        # Extract Focal Length
        if 'FocalLength' in exif_dict:
            focal = exif_dict['FocalLength']
            if isinstance(focal, tuple):
                focal_val = focal[0] / focal[1]
            else:
                focal_val = float(focal)
            metadata["focal"] = f"{int(focal_val)}mm"
        
        # Extract Date
        if 'DateTime' in exif_dict:
            try:
                date_str = exif_dict['DateTime']
                dt = datetime.strptime(date_str, '%Y:%m:%d %H:%M:%S')
                metadata["date"] = dt.strftime('%Y-%m-%d')
            except:
                pass
        
    except Exception as e:
        print(f"Warning: Could not read EXIF from {image_path}: {e}")
    
    return metadata

def parse_existing_albums(albums_file: str) -> Tuple[List[Dict], Dict[str, List[str]]]:
    folder_to_photos = {}
    
    if not os.path.exists(albums_file):
        return [], folder_to_photos
    
    with open(albums_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract all image paths and their folder names using regex
    # Pattern: /images/albums/FOLDERNAME/FILENAME.jpg
    image_paths = re.findall(r"'/images/albums/([^/]+)/([^/']+\.jpg)'", content, re.IGNORECASE)
    
    # Build map of folders to photos
    for folder, filename in image_paths:
        if folder not in folder_to_photos:
            folder_to_photos[folder] = []
        if filename not in folder_to_photos[folder]:
            folder_to_photos[folder].append(filename)
    
    return [], folder_to_photos

def get_image_files(album_folder: str) -> List[str]:
    files = []
    for file in os.listdir(album_folder):
        if file.lower().endswith(('.jpg', '.jpeg')):
            files.append(file)
    return sorted(files)

def prompt_for_album_info(folder_name: str, sample_image: str) -> Dict:
    print(f"\n{'='*60}")
    print(f"New Album: {folder_name}")
    print(f"Sample image: {sample_image}")
    print(f"{'='*60}")
    
    title = input("Album Title: ").strip()
    if not title:
        title = folder_name.replace('_', ' ').title()
    
    description = input("Description: ").strip()
    if not description:
        description = f"A collection from {title}"
    
    location = input("Location: ").strip()
    if not location:
        location = "Unknown"
    
    camera = input("Camera: ").strip()
    if not camera:
        camera = "Unknown"
    
    featured_input = input("Featured album? (y/n, default: n): ").strip().lower()
    featured = featured_input == 'y'
    
    return {
        "title": title,
        "description": description,
        "location": location,
        "camera": camera,
        "featured": featured
    }

def generate_album_object(folder_name: str, folder_path: str, album_id: int, existing_album: Optional[Dict] = None, existing_photos_in_folder: List[str] = None) -> Tuple[Dict, bool]:
    image_files = get_image_files(folder_path)
    
    if not image_files:
        print(f"Warning: No images found in {folder_name}")
        return None, False
    
    if existing_photos_in_folder is None:
        existing_photos_in_folder = []
    
    # If this is an existing album, use its metadata
    if existing_album:
        album = existing_album.copy()
        print(f"\nUpdating album: {album['title']}")
        
        # Find new photos not yet in the album
        new_photos = [f for f in image_files if f not in existing_photos_in_folder]
        
        if not new_photos:
            print(f"  No new photos to add.")
            return album, False
        
        print(f"  Found {len(new_photos)} new photo(s)")
        
        # Add new photos
        next_id = max([int(p['id']) for p in album.get('photos', [])]) + 1
        for i, photo_file in enumerate(new_photos):
            photo_path = os.path.join(folder_path, photo_file)
            metadata = get_image_metadata(photo_path)
            
            photo_obj = {
                "id": str(next_id + i),
                "src": f"/images/albums/{folder_name}/{photo_file}",
                "settings": {
                    "iso": metadata["iso"],
                    "aperture": metadata["aperture"],
                    "shutter": metadata["shutter"],
                    "focal": metadata["focal"]
                }
            }
            album["photos"].append(photo_obj)
        
        album["photoCount"] = len(album["photos"])
        return album, True
    
    # New album
    album_info = prompt_for_album_info(folder_name, image_files[0])
    
    photos = []
    for idx, photo_file in enumerate(image_files, 1):
        photo_path = os.path.join(folder_path, photo_file)
        metadata = get_image_metadata(photo_path)
        
        photo_obj = {
            "id": str(idx),
            "src": f"/images/albums/{folder_name}/{photo_file}",
            "settings": {
                "iso": metadata["iso"],
                "aperture": metadata["aperture"],
                "shutter": metadata["shutter"],
                "focal": metadata["focal"]
            }
        }
        photos.append(photo_obj)
    
    # Use first photo's date if available
    first_photo_path = os.path.join(folder_path, image_files[0])
    metadata = get_image_metadata(first_photo_path)
    album_date = metadata.get("date") or datetime.now().strftime('%Y-%m-%d')
    
    album = {
        "id": album_id,
        "title": album_info["title"],
        "description": album_info["description"],
        "coverImage": f"/images/albums/{folder_name}/{image_files[0]}",
        "date": album_date,
        "photoCount": len(photos),
        "location": album_info["location"],
        "camera": album_info["camera"],
        "featured": album_info["featured"],
        "photos": photos
    }
    
    return album, True

def albums_to_typescript(albums: List[Dict]) -> str:
    lines = [
        "export type Album = {",
        "  id: number;",
        "  title: string;",
        "  description: string;",
        "  coverImage: string;",
        "  date: string;",
        "  photoCount: number;",
        "  location: string;",
        "  camera: string;",
        "  featured: boolean;",
        "  photos: Photo[];",
        "};",
        "",
        "export type Photo = {",
        "  id: string;",
        "  src: string;",
        "  settings: {",
        "    iso: string;",
        "    aperture: string;",
        "    shutter: string;",
        "    focal: string;",
        "  };",
        "};",
        "",
        "export const albums: Album[] = ["
    ]
    
    for i, album in enumerate(albums):
        lines.append("  {")
        lines.append(f"    id: {album['id']},")
        lines.append(f"    title: '{album['title']}',")
        lines.append(f"    description: '{album['description']}',")
        lines.append(f"    coverImage: '{album['coverImage']}',")
        lines.append(f"    date: '{album['date']}',")
        lines.append(f"    photoCount: {album['photoCount']},")
        lines.append(f"    location: '{album['location']}',")
        lines.append(f"    camera: '{album['camera']}',")
        lines.append(f"    featured: {str(album['featured']).lower()},")
        lines.append("    photos: [")
        
        for j, photo in enumerate(album['photos']):
            lines.append(f"      {{ id: '{photo['id']}', src: '{photo['src']}', settings: {{ iso: '{photo['settings']['iso']}', aperture: '{photo['settings']['aperture']}', shutter: '{photo['settings']['shutter']}', focal: '{photo['settings']['focal']}' }} }},")
        
        lines.append("    ]")
        lines.append("  }" + ("," if i < len(albums) - 1 else ""))
    
    lines.append("];")
    return "\n".join(lines)

def read_existing_albums_data(albums_file: str) -> List[Dict]:
    if not os.path.exists(albums_file):
        return []
    
    with open(albums_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    try:
        # Extract just the array part
        match = re.search(r'export const albums: Album\[\] = (\[[\s\S]*?\]);', content)
        if not match:
            return []
            
        albums_str = match.group(1)

        # 1. Convert booleans
        albums_str = albums_str.replace('true', 'True').replace('false', 'False')
        
        # 2. Add quotes to keys
        albums_str = re.sub(r'(\s+)([a-zA-Z_]\w*)\s*:', r'\1"\2":', albums_str)
        
        # 3. Use AST literal eval
        albums_list = ast.literal_eval(albums_str)
        return albums_list
    except Exception as e:
        print(f"Warning: Could not read full albums data ({e}). Trying regex fallback.")
        pass
        
    return []

def main():
    script_dir = Path(__file__).parent
    images_dir = script_dir / "public" / "images" / "albums"
    albums_file = script_dir / "src" / "data" / "albums.ts"
    
    if not images_dir.exists():
        print(f"Error: Images directory not found at {images_dir}")
        exit(1)
    
    print(f"Scanning albums in: {images_dir}")
    
    # Parse existing albums to get folder/photos mapping and full album data
    _, folder_to_photos = parse_existing_albums(str(albums_file))
    existing_albums_list = read_existing_albums_data(str(albums_file))
    
    # Create a map of folder
    folder_to_album = {}
    for album in existing_albums_list:
        photos = album.get('photos', [])
        if photos:
            # Extract folder from first photo's src
            first_src = photos[0].get('src', '')
            folder_match = re.search(r'/images/albums/([^/]+)/', first_src)
            if folder_match:
                folder = folder_match.group(1)
                folder_to_album[folder] = album
    
    # Scan for album folders
    album_folders = sorted([d for d in os.listdir(images_dir) 
                           if os.path.isdir(os.path.join(images_dir, d))])
    
    if not album_folders:
        print("No album folders found!")
        exit(1)
    
    print(f"Found {len(album_folders)} album folder(s): {', '.join(album_folders)}\n")
    
    updated_albums = []
    new_album_count = 0
    updated_album_count = 0
    
    for folder_name in album_folders:
        folder_path = os.path.join(images_dir, folder_name)
        
        # Check if this folder already has photos in albums.ts
        if folder_name in folder_to_album:
            existing_album = folder_to_album[folder_name]
            existing_photos = folder_to_photos.get(folder_name, [])
            
            album, is_updated = generate_album_object(
                folder_name, folder_path, existing_album['id'], 
                existing_album=existing_album,
                existing_photos_in_folder=existing_photos
            )
            if is_updated:
                updated_album_count += 1
        else:
            # New album - find next available ID
            max_id = max([a['id'] for a in existing_albums_list], default=0)
            album, is_new = generate_album_object(
                folder_name, folder_path, max_id + 1
            )
            if is_new:
                new_album_count += 1
        
        if album:
            updated_albums.append(album)
    
    # Sort by ID
    updated_albums.sort(key=lambda x: x['id'])
    
    # Generate TypeScript code
    ts_code = albums_to_typescript(updated_albums)
    
    # Write to file
    with open(albums_file, 'w', encoding='utf-8') as f:
        f.write(ts_code)
    
    print("\n" + "="*60)
    print(f"✓ Updated albums.ts")
    print(f"  - New albums: {new_album_count}")
    print(f"  - Updated albums: {updated_album_count}")
    print(f"  - Total albums: {len(updated_albums)}")
    print(f"  - Total photos: {sum(a['photoCount'] for a in updated_albums)}")
    print("="*60)

if __name__ == "__main__":
    main()
