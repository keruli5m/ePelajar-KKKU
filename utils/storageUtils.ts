
/**
 * Helper global untuk memadam item daripada LocalStorage dan memastikan konsistensi data.
 */
export const deleteItemFromStorage = (storageKey: string, id: string) => {
  console.log(`[StorageUtils] Memadam ID: ${id} daripada kunci: ${storageKey}`);
  
  // 1. Ambil data sedia ada
  const savedData = localStorage.getItem(storageKey);
  if (!savedData) {
    console.warn(`[StorageUtils] Tiada data dijumpai untuk kunci: ${storageKey}`);
    return [];
  }

  try {
    const items = JSON.parse(savedData);
    
    // 2. Tapis data (buang ID yang sepadan)
    // Gunakan String() untuk memastikan perbandingan jenis data yang konsisten
    const updated = items.filter((item: any) => String(item.id) !== String(id));
    
    // 3. Simpan semula ke LocalStorage
    localStorage.setItem(storageKey, JSON.stringify(updated));
    console.log(`[StorageUtils] Berjaya mengemaskini LocalStorage. Baki item: ${updated.length}`);
    
    return updated;
  } catch (error) {
    console.error(`[StorageUtils] Ralat semasa memproses data:`, error);
    return [];
  }
};
