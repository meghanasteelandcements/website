const cache = new Map();

/**
 * Loads the first sheet of an .xlsx file from /public and returns its
 * rows as objects. The (large) xlsx library is imported only when a
 * sheet is first needed, and results are cached per file.
 */
export function loadExcel(path) {
    if (!cache.has(path)) {
        cache.set(
            path,
            readExcel(path).catch((error) => {
                cache.delete(path); // allow a retry after a failure
                throw error;
            })
        );
    }
    return cache.get(path);
}

async function readExcel(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`Could not load ${path} (HTTP ${response.status})`);
    }

    if (response.headers.get("content-type")?.includes("text/html")) {
        throw new Error(`${path} returned a web page instead of an Excel file`);
    }

    const [XLSX, buffer] = await Promise.all([
        import("xlsx"),
        response.arrayBuffer(),
    ]);

    const workbook = XLSX.read(buffer, { type: "array" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    return XLSX.utils
        .sheet_to_json(sheet)
        .filter((row) =>
            Object.values(row).some((v) => String(v ?? "").trim() !== "")
        );
}
