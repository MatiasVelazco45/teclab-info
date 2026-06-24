// reportes-teclab.js
// Lógica para renderizado dinámico, reordenamiento con Drag & Drop y personalización de materiales.

// 1. Estructura de Tablas responsivas
document.querySelectorAll("table").forEach((table) => {
  const headers = Array.from(table.querySelectorAll("thead th")).map((th) =>
    th.textContent.trim()
  );

  table.querySelectorAll("tbody tr").forEach((row) => {
    Array.from(row.children).forEach((cell, index) => {
      if (headers[index]) {
        cell.dataset.label = headers[index];
      }
    });
  });
});

// 2. Mapeo de tipos de archivo según extensión y mimeType
const getKindFromMimeAndName = (mimeType, name) => {
  if (mimeType) {
    if (mimeType.startsWith("image/")) return "image";
    if (mimeType.startsWith("video/")) return "video";
    if (mimeType.startsWith("audio/")) return "audio";
    if (mimeType === "application/pdf") return "pdf";
  }
  
  const ext = name.split('.').pop().toLowerCase();
  if (['png', 'jpeg', 'jpg', 'gif', 'webp'].includes(ext)) return "image";
  if (['mp4', 'mpeg', 'webm', 'ogg', 'mov'].includes(ext)) return "video";
  if (['mp3', 'wav', 'ogg', 'm4a'].includes(ext)) return "audio";
  if (ext === 'pdf') return "pdf";
  
  return "other";
};

// 3. Ayudantes para etiquetas visuales y placeholders
const getPlaceholderText = (kind) => {
  if (kind === "video") return "Video integrado";
  if (kind === "image") return "Imagen integrada";
  if (kind === "audio") return "Audio integrado";
  if (kind === "pdf") return "PDF integrado";
  return "Documento";
};

const getFileExtensionTag = (name, kind) => {
  const ext = name.split('.').pop().toUpperCase();
  if (ext.length > 4) return kind.toUpperCase();
  return ext;
};

const getFileLabelForCareer = (name, kind) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("video")) return "Video de carrera";
  if (lowerName.includes("placa") || lowerName.includes("whatsapp image")) return "Placa de presentación";
  if (lowerName.includes("plan de estudio") || lowerName.includes("plan")) return "Plan de estudio";
  if (lowerName.includes("contenido") || lowerName.includes("piezas")) return "Contenido de carrera";
  if (lowerName.includes("comercial") || lowerName.includes("teclab")) return "PDF comercial";
  
  if (kind === "video") return "Video de carrera";
  if (kind === "pdf") return "Documento PDF";
  if (kind === "image") return "Imagen comercial";
  return "Material de apoyo";
};

// 4. Lógica de Persistencia en localStorage (Reordenamiento y ocultos)
const getSavedFolderOrder = () => {
  const saved = localStorage.getItem("teclab_folder_order");
  return saved ? JSON.parse(saved) : null;
};

const getHiddenFiles = () => {
  const saved = localStorage.getItem("teclab_hidden_files");
  return saved ? JSON.parse(saved) : [];
};

const hideFile = (fileId, cardElement) => {
  cardElement.classList.add("hiding");
  cardElement.addEventListener("transitionend", () => {
    const parentGroup = cardElement.closest(".material-group");
    cardElement.remove();
    updateGroupCount(parentGroup);
  });
  
  const hidden = getHiddenFiles();
  if (!hidden.includes(fileId)) {
    hidden.push(fileId);
    localStorage.setItem("teclab_hidden_files", JSON.stringify(hidden));
  }
};

const updateGroupCount = (group) => {
  if (!group) return;
  const countEl = group.querySelector("summary strong");
  if (!countEl) return;
  
  const visibleCards = group.querySelectorAll(".asset-card:not(.hiding)");
  const count = visibleCards.length;
  
  if (countEl.textContent.includes("material")) {
    countEl.textContent = `${count} ${count === 1 ? 'material' : 'materiales'}`;
  }
  
  if (count === 0) {
    group.style.display = "none";
  }
};

// 5. Configurar Botón Flotante para Restablecer
const setupResetButton = () => {
  if (document.getElementById("reset-customization-btn")) {
    // Si ya existe, ver si debemos quitarlo si no hay personalizaciones
    const hasFolderOrder = localStorage.getItem("teclab_folder_order");
    const hasCareerOrder = localStorage.getItem("teclab_career_order");
    const hasHidden = localStorage.getItem("teclab_hidden_files");
    const hasHiddenItems = hasHidden && JSON.parse(hasHidden).length > 0;
    
    if (!hasFolderOrder && !hasCareerOrder && !hasHiddenItems) {
      document.getElementById("reset-customization-btn").remove();
    }
    return;
  }
  
  const hasFolderOrder = localStorage.getItem("teclab_folder_order");
  const hasCareerOrder = localStorage.getItem("teclab_career_order");
  const hasHidden = localStorage.getItem("teclab_hidden_files");
  const hasHiddenItems = hasHidden && JSON.parse(hasHidden).length > 0;
  
  if (hasFolderOrder || hasCareerOrder || hasHiddenItems) {
    const btn = document.createElement("button");
    btn.id = "reset-customization-btn";
    btn.className = "floating-reset-btn";
    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:-1px;">
        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
      </svg>
      Restablecer Vista
    `;
    btn.addEventListener("click", () => {
      localStorage.removeItem("teclab_folder_order");
      localStorage.removeItem("teclab_career_order");
      localStorage.removeItem("teclab_hidden_files");
      window.location.reload();
    });
    document.body.append(btn);
  }
};

// 6. Configurar Drag and Drop para reordenamiento
const setupDragAndDrop = (container, storageKey) => {
  let dragged = null;
  
  container.querySelectorAll(".material-group").forEach((item) => {
    const summary = item.querySelector("summary");
    if (summary && !summary.querySelector(".drag-handle")) {
      const handle = document.createElement("span");
      handle.className = "drag-handle";
      handle.innerHTML = "⋮⋮";
      handle.title = "Arrastra para reordenar";
      summary.prepend(handle);
    }
    
    item.setAttribute("draggable", "true");
    
    item.addEventListener("dragstart", (e) => {
      dragged = item;
      item.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
    });
    
    item.addEventListener("dragend", () => {
      item.classList.remove("dragging");
      dragged = null;
      
      // Guardar el nuevo orden en localStorage
      const order = Array.from(container.querySelectorAll(".material-group summary span:not(.drag-handle)"))
        .map(span => span.textContent.trim());
      localStorage.setItem(storageKey, JSON.stringify(order));
      setupResetButton();
    });
    
    item.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      
      const target = item;
      if (dragged && target !== dragged) {
        const rect = target.getBoundingClientRect();
        const next = (e.clientY - rect.top) / (rect.bottom - rect.top) > 0.5;
        container.insertBefore(dragged, next ? target.nextSibling : target);
      }
    });
  });
};

// 7. Renderizado de Recursos (Local y Google Drive)
const renderAsset = (card) => {
  if (card.dataset.loaded === "true") return;

  const stage = card.querySelector(".asset-stage");
  const meta = card.querySelector(".asset-meta");
  const src = card.dataset.src;
  const kind = card.dataset.kind;
  const name = card.dataset.name || "Material";

  if (!stage || !src) return;

  // Detectar si el origen es un ID de Google Drive (sin extensiones ni barras)
  const isDriveId = src && !src.includes("/") && !src.includes(".");
  
  let viewUrl = src;
  let downloadUrl = src;
  
  if (isDriveId) {
    if (kind === "image") {
      viewUrl = `https://lh3.googleusercontent.com/d/${src}`;
    } else if (kind === "pdf") {
      viewUrl = `https://docs.google.com/viewer?srcid=${src}&pid=explorer&efh=false&a=v&chrome=false&embedded=true`;
    } else {
      viewUrl = `https://docs.google.com/uc?export=download&id=${src}`;
    }
    downloadUrl = `https://docs.google.com/uc?export=download&id=${src}`;
  }

  // Insertar la visualización del recurso
  if (kind === "image") {
    const image = document.createElement("img");
    image.loading = "lazy";
    image.src = viewUrl;
    image.alt = name;
    stage.replaceChildren(image);
  } else if (kind === "video") {
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.src = viewUrl;
    stage.replaceChildren(video);
  } else if (kind === "audio") {
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.src = viewUrl;
    stage.replaceChildren(audio);
  } else if (kind === "pdf") {
    const iframe = document.createElement("iframe");
    iframe.src = viewUrl;
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "none";
    stage.replaceChildren(iframe);
  } else {
    stage.replaceChildren(
      Object.assign(document.createElement("span"), {
        textContent: "Guardado en Drive. Usa 'Descargar' o el enlace para abrirlo.",
      })
    );
  }

  // Botón de descargar y enlace a Drive
  if (meta && !meta.querySelector(".download-button")) {
    const download = document.createElement("a");
    download.className = "download-button";
    download.href = downloadUrl;
    download.download = name;
    download.target = "_blank";
    download.textContent = "Descargar";
    meta.append(download);
    
    if (isDriveId) {
      const driveLink = document.createElement("a");
      driveLink.className = "drive-link-button";
      driveLink.href = `https://drive.google.com/file/d/${src}/view?usp=drivesdk`;
      driveLink.target = "_blank";
      driveLink.textContent = "Ver en Drive ↗";
      meta.append(driveLink);
    }
  }

  card.dataset.loaded = "true";
};

// 8. Inicialización de la Biblioteca de Materiales (materiales-redes.html)
const ADVISOR_FOLDERS = [
  "capacitacion", "asesor", "admision", "instructivo", "conversacion", 
  "macro digital", "curso comercial", "portal alumno"
];

const isAdvisorFolder = (folderName) => {
  const norm = folderName.toLowerCase();
  return ADVISOR_FOLDERS.some(kw => norm.includes(kw));
};

const initLibraryPage = () => {
  const marketingContainer = document.getElementById("library-marketing-root");
  const advisorsContainer = document.getElementById("library-advisors-root");
  
  if ((marketingContainer || advisorsContainer) && window.TECLAB_MATERIALES) {
    const savedOrder = getSavedFolderOrder();
    const hiddenFiles = getHiddenFiles();
    
    let sortedData = [...window.TECLAB_MATERIALES];
    if (savedOrder) {
      sortedData.sort((a, b) => {
        const idxA = savedOrder.indexOf(a.folderName);
        const idxB = savedOrder.indexOf(b.folderName);
        if (idxA === -1 && idxB === -1) return 0;
        if (idxA === -1) return 1;
        if (idxB === -1) return -1;
        return idxA - idxB;
      });
    }
    
    if (marketingContainer) marketingContainer.innerHTML = "";
    if (advisorsContainer) advisorsContainer.innerHTML = "";
    
    sortedData.forEach((folder) => {
      // Filtrar los que ocultó el usuario
      const visibleFiles = folder.files.filter(f => !hiddenFiles.includes(f.id));
      if (visibleFiles.length === 0) return;
      
      const details = document.createElement("details");
      details.className = "material-group";
      
      const summary = document.createElement("summary");
      summary.innerHTML = `<span>${folder.folderName}</span><strong>${visibleFiles.length} ${visibleFiles.length === 1 ? 'material' : 'materiales'}</strong>`;
      details.append(summary);
      
      const grid = document.createElement("div");
      grid.className = "asset-grid";
      
      visibleFiles.forEach((file) => {
        const kind = getKindFromMimeAndName(file.mimeType, file.name);
        
        const article = document.createElement("article");
        article.className = "asset-card";
        article.dataset.kind = kind;
        article.dataset.src = file.id;
        article.dataset.name = file.name;
        
        // Botón para ocultar ("X")
        const hideBtn = document.createElement("button");
        hideBtn.className = "hide-card-button";
        hideBtn.innerHTML = "&times;";
        hideBtn.title = "Ocultar material";
        hideBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          hideFile(file.id, article);
        });
        article.append(hideBtn);
        
        // Contenedor visual
        const stage = document.createElement("div");
        stage.className = "asset-stage";
        stage.innerHTML = `<span>${getPlaceholderText(kind)}</span>`;
        article.append(stage);
        
        // Metadatos
        const meta = document.createElement("div");
        meta.className = "asset-meta";
        meta.innerHTML = `
          <h3>${file.name}</h3>
          <p><span class="tag">${getFileExtensionTag(file.name, kind)}</span><span class="tag">${file.size}</span></p>
          <p class="path">${folder.folderName}</p>
        `;
        article.append(meta);
        
        grid.append(article);
      });
      
      details.append(grid);
      
      // Decidir en qué sección colocarlo
      if (isAdvisorFolder(folder.folderName)) {
        if (advisorsContainer) advisorsContainer.append(details);
      } else {
        if (marketingContainer) marketingContainer.append(details);
      }
    });
    
    // Configurar toggle para renderizado lazy
    const allGroups = document.querySelectorAll(".material-group");
    allGroups.forEach((group) => {
      group.addEventListener("toggle", () => {
        if (!group.open) return;
        group.querySelectorAll(".asset-card").forEach(renderAsset);
      });
      if (group.open) {
        group.querySelectorAll(".asset-card").forEach(renderAsset);
      }
    });
    
    if (marketingContainer) setupDragAndDrop(marketingContainer, "teclab_folder_order");
    if (advisorsContainer) setupDragAndDrop(advisorsContainer, "teclab_folder_order");
    setupResetButton();
  }
};

// 9. Filtrado de Materiales por Carrera
const matchesCareer = (fileName, folderName, careerName) => {
  const normFile = fileName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const normCareer = careerName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  if (normCareer === "programacion") {
    return normFile.includes("programacion");
  }
  if (normCareer === "qa testing" || normCareer === "quality assurance") {
    return normFile.includes("qa") || normFile.includes("quality assurance") || normFile.includes("testing");
  }
  if (normCareer === "redes informaticas") {
    return normFile.includes("redes");
  }
  if (normCareer === "cloud administration") {
    return normFile.includes("cloud");
  }
  if (normCareer === "seguridad informatica") {
    return normFile.includes("seguridad") || normFile.includes("cyber") || normFile.includes("ciber");
  }
  if (normCareer === "gestion contable") {
    return normFile.includes("contable") || normFile.includes("contabilidad");
  }
  
  return normFile.includes(normCareer);
};

// 10. Inicialización de la Página de Carreras (carreras.html)
const initCarrerasPage = () => {
  const careerGroups = document.querySelectorAll(".career-group");
  const hiddenFiles = getHiddenFiles();
  
  if (careerGroups.length > 0 && window.TECLAB_MATERIALES) {
    careerGroups.forEach((group) => {
      const titleEl = group.querySelector(".career-copy h2");
      if (!titleEl) return;
      const careerName = titleEl.textContent.trim();
      
      const grid = group.querySelector(".career-assets");
      if (!grid) return;
      grid.innerHTML = "";
      
      // Buscar archivos en todas las carpetas que pertenezcan a la carrera
      const matchedFiles = [];
      window.TECLAB_MATERIALES.forEach((folder) => {
        folder.files.forEach((file) => {
          if (!hiddenFiles.includes(file.id) && matchesCareer(file.name, folder.folderName, careerName)) {
            matchedFiles.push({ ...file, folderName: folder.folderName });
          }
        });
      });
      
      // Renderizar los archivos correspondientes
      matchedFiles.forEach((file) => {
        const kind = getKindFromMimeAndName(file.mimeType, file.name);
        
        const article = document.createElement("article");
        article.className = "asset-card";
        article.dataset.kind = kind;
        article.dataset.src = file.id;
        article.dataset.name = file.name;
        
        // Botón ocultar ("X")
        const hideBtn = document.createElement("button");
        hideBtn.className = "hide-card-button";
        hideBtn.innerHTML = "&times;";
        hideBtn.title = "Ocultar material";
        hideBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          hideFile(file.id, article);
        });
        article.append(hideBtn);
        
        // Contenedor visual
        const stage = document.createElement("div");
        stage.className = "asset-stage";
        stage.innerHTML = `<span>${getPlaceholderText(kind)}</span>`;
        article.append(stage);
        
        // Metadatos
        const meta = document.createElement("div");
        meta.className = "asset-meta";
        meta.innerHTML = `
          <h3>${getFileLabelForCareer(file.name, kind)}</h3>
          <p><span class="tag">${getFileExtensionTag(file.name, kind)}</span><span class="tag">${file.size}</span></p>
          <p class="path">${file.folderName}\\${file.name}</p>
        `;
        article.append(meta);
        
        grid.append(article);
      });
    });
    
    // Configurar reordenamiento por Drag and Drop
    const container = document.querySelector(".careers-page .section");
    if (container) {
      const savedOrder = localStorage.getItem("teclab_career_order");
      if (savedOrder) {
        const orderArr = JSON.parse(savedOrder);
        const groups = Array.from(container.querySelectorAll(".career-group"));
        groups.sort((a, b) => {
          const nameA = a.querySelector("summary span").textContent.trim();
          const nameB = b.querySelector("summary span").textContent.trim();
          const idxA = orderArr.indexOf(nameA);
          const idxB = orderArr.indexOf(nameB);
          if (idxA === -1 && idxB === -1) return 0;
          if (idxA === -1) return 1;
          if (idxB === -1) return -1;
          return idxA - idxB;
        });
        groups.forEach(g => container.append(g));
      }
      
      setupDragAndDrop(container, "teclab_career_order");
    }
    
    // Toggles de grupos de carrera
    careerGroups.forEach((group) => {
      group.addEventListener("toggle", () => {
        if (!group.open) return;
        group.querySelectorAll(".asset-card").forEach(renderAsset);
      });
      if (group.open) {
        group.querySelectorAll(".asset-card").forEach(renderAsset);
      }
    });
    
    setupResetButton();
  }
};

// 11. Ejecución al Cargar
document.addEventListener("DOMContentLoaded", () => {
  initLibraryPage();
  initCarrerasPage();
  
  // Audios estáticos en gestion-ventas.html
  document.querySelectorAll(".material-group:not(.career-group):not(#library-dynamic-root .material-group)").forEach((group) => {
    group.addEventListener("toggle", () => {
      if (!group.open) return;
      group.querySelectorAll(".asset-card").forEach(renderAsset);
    });
    if (group.open) {
      group.querySelectorAll(".asset-card").forEach(renderAsset);
    }
  });
  
  // Asegurar que botones preexistentes en HTML se abran en pestaña nueva
  document.querySelectorAll("a.download-button").forEach((btn) => {
    btn.target = "_blank";
  });
});
