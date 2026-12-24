export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const downloadText = (text: string, mime: string, filename: string) =>
  downloadBlob(new Blob([text], { type: mime }), filename);
