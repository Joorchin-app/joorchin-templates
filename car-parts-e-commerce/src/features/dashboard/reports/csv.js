/** Staff reports use the platform export engine. Never call from visitor pages. */
import { downloadExport } from "@/api/backoffice/data-export";
export async function downloadCsv(definition) {
  const blob = await downloadExport({
    ...definition,
    options: { ...definition.options, format: "csv" },
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "report.csv";
  link.click();
  URL.revokeObjectURL(url);
}
