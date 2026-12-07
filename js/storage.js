function saveRecords() {
    localStorage.setItem(
        "records",
        JSON.stringify(records)
    );
}

function loadRecords() {
    return JSON.parse(
        localStorage.getItem("records")
    ) || [];
}