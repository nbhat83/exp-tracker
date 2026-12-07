
function backupData() {

    const data =
        JSON.stringify(records, null, 2);

    const blob = new Blob(
        [data],
        { type: "application/json" }
    );

    const link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download =
        "records-backup.json";

    link.click();
}

restoreBtn.addEventListener("click", () => {restoreFile.click();});

restoreFile.addEventListener(
    "change",
    function(event) {

        const file =
            event.target.files[0];

        if (!file) return;

        const reader =
            new FileReader();

        reader.onload = function(e) {

            try {

                records =
                    JSON.parse(e.target.result);

                saveRecords();

                renderTable();

                alert(
                    "Data restored successfully"
                );

            } catch {

                alert(
                    "Invalid backup file"
                );
            }
        };

        reader.readAsText(file);
    }
);