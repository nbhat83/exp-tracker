function exportToExcel() {

    const worksheet = XLSX.utils.json_to_sheet(records);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Expenses"
    );

    XLSX.writeFile(
        workbook,
        "Expenses.xlsx"
    );
}