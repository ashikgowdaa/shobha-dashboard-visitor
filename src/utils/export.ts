// src/utils/exportUtils.ts
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import Papa from "papaparse";

/**
 * Export table data to PDF or CSV
 * @param format - "pdf" or "csv"
 * @param columns - array of column definitions (must have `title` and `dataIndex`)
 * @param data - array of row objects
 * @param fileName - optional file name (default: "export")
 */


export const exportTableData = (
    format: "pdf" | "csv",
    columns: { title: string; dataIndex: string }[],
    data: any[],
    fileName: string = "export"
) => {
    
    if (!data || data.length === 0) {

        console.warn("No data to export");
        return;
    }

    const headers = columns.map(col => col.title);
    const rows = data.map(row =>
        columns.map(col => row[col.dataIndex] ?? "")
    );

    if (format === "pdf") {
        const doc = new jsPDF();
        doc.text(fileName, 14, 10);
        autoTable(doc, {
            head: [headers],
            body: rows,
        });
        doc.save(`${fileName}.pdf`);
    } else if (format === "csv") {
        const csv = Papa.unparse({
            fields: headers,
            data: rows,
        });
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.setAttribute("download", `${fileName}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};
