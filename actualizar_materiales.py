import urllib.request
import urllib.parse
import json
import os

# CONFIGURACION: Reemplaza con tus datos de Google Drive
# Puedes crear una API Key gratuita en la consola de Google Cloud (habilitando la API de Google Drive)
FOLDER_ID = "INGRESA_AQUI_EL_ID_DE_TU_CARPETA"
API_KEY = "INGRESA_AQUI_TU_API_KEY"

def format_size(bytes_str):
    if not bytes_str:
        return "N/A"
    try:
        bytes_val = int(bytes_str)
        for unit in ['B', 'KB', 'MB', 'GB']:
            if bytes_val < 1024:
                if bytes_val == int(bytes_val):
                    return f"{int(bytes_val)} {unit}"
                return f"{bytes_val:.1f} {unit}".replace('.', ',')
            bytes_val /= 1024
        return f"{bytes_val:.1f} TB".replace('.', ',')
    except:
        return "N/A"

def get_files_in_folder(folder_id, api_key):
    query = f"'{folder_id}' in parents and trashed = false"
    params = {
        "q": query,
        "key": api_key,
        "fields": "files(id,name,mimeType,size)",
        "pageSize": 1000
    }
    url = "https://www.googleapis.com/drive/v3/files?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as response:
            res_data = json.loads(response.read().decode('utf-8'))
            return res_data.get('files', [])
    except Exception as e:
        print(f"Error al leer carpeta {folder_id}: {e}")
        return []

def traverse_drive(folder_id, api_key, current_path=""):
    all_files = []
    items = get_files_in_folder(folder_id, api_key)
    
    for item in items:
        name = item.get('name')
        mime_type = item.get('mimeType')
        item_id = item.get('id')
        
        if mime_type == 'application/vnd.google-apps.folder':
            # Es una subcarpeta
            sub_path = f"{current_path} / {name}" if current_path else name
            print(f"Explorando subcarpeta: {sub_path}")
            sub_files = traverse_drive(item_id, api_key, sub_path)
            all_files.extend(sub_files)
        else:
            # Es un archivo
            size_formatted = format_size(item.get('size'))
            all_files.append({
                "id": item_id,
                "name": name,
                "mimeType": mime_type,
                "size": size_formatted,
                "path": current_path or "Raíz"
            })
            
    return all_files

def main():
    if FOLDER_ID == "INGRESA_AQUI_EL_ID_DE_TU_CARPETA" or API_KEY == "INGRESA_AQUI_TU_API_KEY":
        print("\n=========================================================================")
        print(" ATENCION: Debes configurar FOLDER_ID y API_KEY al inicio del script.")
        print(" Edita el archivo 'actualizar_materiales.py' con tus credenciales.")
        print("=========================================================================\n")
        return
        
    print("Iniciando escaneo de Google Drive...")
    try:
        files = traverse_drive(FOLDER_ID, API_KEY)
        print(f"\nEscaneo finalizado. Se encontraron {len(files)} archivos.")
        
        # Agrupar por carpeta/path
        grouped = {}
        for f in files:
            path = f["path"]
            if path not in grouped:
                grouped[path] = []
            grouped[path].append(f)
            
        # Convertir al formato final de la base de datos
        db_structure = []
        for path, file_list in grouped.items():
            db_structure.append({
                "folderName": path,
                "files": file_list
            })
            
        # Ordenar carpetas alfabéticamente por defecto
        db_structure.sort(key=lambda x: x["folderName"].lower())
        
        # Guardar en data-materiales.js
        output_file = "data-materiales.js"
        js_content = f"// Archivo generado automaticamente por actualizar_materiales.py\nwindow.TECLAB_MATERIALES = {json.dumps(db_structure, indent=2, ensure_ascii=False)};\n"
        
        with open(output_file, "w", encoding="utf-8") as f:
            f.write(js_content)
            
        print(f"Base de datos guardada exitosamente en '{output_file}'!")
        print("Ahora puedes hacer git add, git commit y git push para actualizar tu pagina.")
        
    except Exception as e:
        print(f"Error general durante la sincronizacion: {e}")

if __name__ == "__main__":
    main()
