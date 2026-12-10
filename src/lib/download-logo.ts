/** Henter partnerens logo og gemmer det som fil, fx "newsec-logo.png". */
export async function downloadLogo(url: string, slug: string) {
  const extFromUrl = (url.split("?")[0].split(".").pop() || "").toLowerCase();
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(String(res.status));
    const blob = await res.blob();
    const extFromType: Record<string, string> = {
      "image/png": "png", "image/jpeg": "jpg", "image/svg+xml": "svg", "image/webp": "webp", "image/gif": "gif",
    };
    const ext = extFromType[blob.type] || (extFromUrl.length <= 4 ? extFromUrl : "png") || "png";
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `${slug || "logo"}-logo.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  } catch {
    // Hvis filen ikke kan hentes direkte, åbnes den i en ny fane, så den kan gemmes derfra
    window.open(url, "_blank", "noopener");
  }
}
