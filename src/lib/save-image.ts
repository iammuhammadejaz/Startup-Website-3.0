/** Saves a picture to the visitor's device. */
export function saveImage(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** Opens a chosen file as a picture. Fails if the browser can't show it. */
export async function openImage(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise((done, fail) => {
      img.onload = done;
      img.onerror = fail;
      img.src = url;
    });
    if (!img.naturalWidth) throw new Error("No size");
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}
