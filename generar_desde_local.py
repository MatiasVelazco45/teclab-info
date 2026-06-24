import os
import json

# Directorio local de materiales
ASSETS_DIR = "materiales-assets"

def format_size(bytes_val):
    try:
        bytes_val = float(bytes_val)
        for unit in ['B', 'KB', 'MB', 'GB']:
            if bytes_val < 1024:
                if bytes_val == int(bytes_val):
                    return f"{int(bytes_val)} {unit}"
                return f"{bytes_val:.1f} {unit}".replace('.', ',')
            bytes_val /= 1024
        return f"{bytes_val:.1f} TB".replace('.', ',')
    except:
        return "N/A"

def get_mime_type_from_extension(filename):
    ext = filename.split('.')[-1].lower()
    mapping = {
        'png': 'image/png',
        'jpg': 'image/jpeg',
        'jpeg': 'image/jpeg',
        'gif': 'image/gif',
        'webp': 'image/webp',
        'mp4': 'video/mp4',
        'mpeg': 'video/mpeg',
        'webm': 'video/webm',
        'mov': 'video/quicktime',
        'mp3': 'audio/mpeg',
        'wav': 'audio/wav',
        'ogg': 'audio/ogg',
        'm4a': 'audio/mp4',
        'pdf': 'application/pdf',
        'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    }
    return mapping.get(ext, 'application/octet-stream')

def scan_local_assets():
    if not os.path.exists(ASSETS_DIR):
        print(f"Error: La carpeta '{ASSETS_DIR}' no existe en este directorio.")
        return []

    all_files = []
    
    # Recorrer de forma recursiva
    for root, dirs, files in os.walk(ASSETS_DIR):
        for file in files:
            # Ignorar archivos ocultos o de sistema (como .DS_Store, thumbs.db)
            if file.startswith('.') or file.lower() == 'thumbs.db':
                continue
                
            filepath = os.path.join(root, file)
            # Calcular ruta relativa al directorio de assets
            rel_path = os.path.relpath(root, ASSETS_DIR)
            group_name = rel_path.replace('\\', ' / ') if rel_path != '.' else 'Raíz'
            
            # Obtener tamaño y tipo
            try:
                size_bytes = os.path.getsize(filepath)
                size_formatted = format_size(size_bytes)
            except:
                size_formatted = "N/A"
                
            mime_type = get_mime_type_from_extension(file)
            
            # Ruta de origen local para usar como data-src (usando barras inclinadas para la web)
            web_src = filepath.replace('\\', '/')
            
            all_files.append({
                "id": web_src,  # Usamos la ruta del archivo como ID único local
                "name": file,
                "mimeType": mime_type,
                "size": size_formatted,
                "path": group_name
            })
            
    return all_files

def main():
    print("Escaneando carpeta local 'materiales-assets'...")
    files = scan_local_assets()
    
    if not files:
        print("No se encontraron archivos en la carpeta de materiales.")
        return
        
    print(f"Se encontraron {len(files)} archivos locales.")
    
    # Agrupar por carpeta
    grouped = {}
    for f in files:
        path = f["path"]
        if path not in grouped:
            grouped[path] = []
        grouped[path].append(f)
        
    # Convertir a estructura final
    db_structure = []
    for path, file_list in grouped.items():
        db_structure.append({
            "folderName": path,
            "files": file_list
        })
        
    # Ordenar alfabéticamente
    db_structure.sort(key=lambda x: x["folderName"].lower())
    
    # Escribir en data-materiales.js
    output_file = "data-materiales.js"
    js_content = f"// Base de datos de materiales locales - Generado automáticamente\nwindow.TECLAB_MATERIALES = {json.dumps(db_structure, indent=2, ensure_ascii=False)};\n"
    
    with open(output_file, "w", encoding="utf-8") as f:
        f.write(js_content)
        
    print(f"Base de datos local guardada exitosamente en '{output_file}'!")

if __name__ == "__main__":
    main()
