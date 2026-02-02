export interface PdfConversionResult {
  imageUrl: string;
  file: File | null;
  error?: string;
}

let pdfjsLib: any = null;
let isLoading = false;
let loadPromise: Promise<any> | null = null;

async function loadPdfJs(): Promise<any> {
  if (pdfjsLib) return pdfjsLib;
  if (loadPromise) return loadPromise;

  isLoading = true;
  // @ts-expect-error - pdfjs-dist/build/pdf.mjs is not a module
  loadPromise = import("pdfjs-dist/build/pdf.mjs").then(async (lib) => {
    // Try to set the worker source to a CDN URL that matches the loaded pdfjs version.
    // If the CDN worker cannot be fetched (network/CORS), fall back to the
    // locally vendored worker at `/pdf.worker.min.mjs` (present in `public/`).
    const workerVersion = lib && lib.version ? lib.version : "latest";
    const cdnWorker = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${workerVersion}/build/pdf.worker.min.js`;

    try {
      const res = await fetch(cdnWorker, { method: "HEAD" });
      if (res.ok) {
        lib.GlobalWorkerOptions.workerSrc = cdnWorker;
      } else {
        lib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        // eslint-disable-next-line no-console
        console.warn(
          `pdf.worker CDN returned ${res.status}, falling back to local worker.`,
        );
      }
    } catch (err) {
      lib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      // eslint-disable-next-line no-console
      console.warn(
        "Failed to fetch pdf.worker from CDN, using local worker.",
        err,
      );
    }

    pdfjsLib = lib;
    isLoading = false;
    return lib;
  });

  return loadPromise;
}

export async function convertPdfToImage(
  file: File,
): Promise<PdfConversionResult> {
  try {
    const lib = await loadPdfJs();

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await lib.getDocument({ data: arrayBuffer }).promise;
    const page = await pdf.getPage(1);

    const viewport = page.getViewport({ scale: 4 });
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    if (context) {
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
    }

    await page.render({ canvasContext: context!, viewport }).promise;

    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            // Create a File from the blob with the same name as the pdf
            const originalName = file.name.replace(/\.pdf$/i, "");
            const imageFile = new File([blob], `${originalName}.png`, {
              type: "image/png",
            });

            resolve({
              imageUrl: URL.createObjectURL(blob),
              file: imageFile,
            });
          } else {
            resolve({
              imageUrl: "",
              file: null,
              error: "Failed to create image blob",
            });
          }
        },
        "image/png",
        1.0,
      ); // Set quality to maximum (1.0)
    });
  } catch (err) {
    return {
      imageUrl: "",
      file: null,
      error: `Failed to convert PDF: ${err}`,
    };
  }
}
