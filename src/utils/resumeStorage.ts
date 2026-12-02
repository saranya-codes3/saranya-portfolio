import { generateResumePdfBlob } from './generateResumePdf';

const DB_NAME = 'saranya_portfolio_db';
const STORE_NAME = 'resume_store';
const RESUME_BLOB_KEY = 'custom_resume_pdf';
const META_STORAGE_KEY = 'saranya_resume_meta_v1';

export type ResumeSourceType = 'generated' | 'uploaded' | 'linked';

export interface ResumeMetadata {
  type: ResumeSourceType;
  fileName: string;
  externalUrl?: string;
  updatedAt?: string;
}

const DEFAULT_META: ResumeMetadata = {
  type: 'generated',
  fileName: 'Saranya_Mani_Bala_Dontu_Resume.pdf',
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function savePdfBlobToDb(blob: Blob): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, RESUME_BLOB_KEY);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

async function getPdfBlobFromDb(): Promise<Blob | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const request = tx.objectStore(STORE_NAME).get(RESUME_BLOB_KEY);
      request.onsuccess = () => {
        db.close();
        resolve((request.result as Blob | undefined) ?? null);
      };
      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  } catch {
    return null;
  }
}

async function clearPdfBlobFromDb(): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(RESUME_BLOB_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignore cleanup failures if IndexedDB is unavailable
  }
}

export function getResumeMetadata(): ResumeMetadata {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return DEFAULT_META;
    const parsed = JSON.parse(raw) as ResumeMetadata;
    if (parsed && parsed.type && parsed.fileName) {
      return parsed;
    }
    return DEFAULT_META;
  } catch {
    return DEFAULT_META;
  }
}

export async function saveUploadedResumePdf(file: File): Promise<ResumeMetadata> {
  await savePdfBlobToDb(file);
  const meta: ResumeMetadata = {
    type: 'uploaded',
    fileName: file.name.endsWith('.pdf') ? file.name : `${file.name}.pdf`,
    updatedAt: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  };
  localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
  return meta;
}

export async function saveLinkedResumeUrl(url: string): Promise<ResumeMetadata> {
  await clearPdfBlobFromDb();
  const cleanUrl = url.trim();
  const meta: ResumeMetadata = {
    type: 'linked',
    fileName: 'Saranya_Mani_Bala_Dontu_Resume.pdf',
    externalUrl: cleanUrl,
    updatedAt: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  };
  localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
  return meta;
}

export async function resetResumeToDefault(): Promise<ResumeMetadata> {
  await clearPdfBlobFromDb();
  localStorage.removeItem(META_STORAGE_KEY);
  return DEFAULT_META;
}

function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadActiveResume(): Promise<ResumeMetadata> {
  const meta = getResumeMetadata();

  if (meta.type === 'linked' && meta.externalUrl) {
    const anchor = document.createElement('a');
    anchor.href = meta.externalUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.download = meta.fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    return meta;
  }

  if (meta.type === 'uploaded') {
    const uploadedBlob = await getPdfBlobFromDb();
    if (uploadedBlob) {
      triggerBlobDownload(uploadedBlob, meta.fileName);
      return meta;
    }
  }

  const generatedBlob = generateResumePdfBlob();
  triggerBlobDownload(generatedBlob, DEFAULT_META.fileName);
  return DEFAULT_META;
}
