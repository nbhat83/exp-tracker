

/save the record /
let records = loadRecords();
let editId = null;
let sortColumn = null;
let sortDirection = "asc";



/finction to save record/
/*
 function saveRecords() {
    localStorage.setItem("records", JSON.stringify(records));
}
*/

const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");

addBtn.addEventListener("click", () => {

    const expenseDate = document.getElementById("expenseDate").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const subCategory = document.getElementById("subCategory").value;
    const paymentMode = document.getElementById("paymentMode").value;
    const notes = document.getElementById("notes").value;

    if (
    !expenseDate ||
    !amount ||
    !category
    ) {

    alert(
        "Please enter Date, Amount and Category"
    );

    return;
    }

    if (editId === null) {

        const record = {
            id: Date.now(),
            expenseDate,
            amount,
            category,
            subCategory,
            paymentMode,
            notes
        };

        records.push(record);

    } else {

        const record = records.find(r => r.id === editId);

        record.expenseDate = expenseDate;
        record.amount = amount;
        record.category = category;
        record.subCategory = subCategory;
        record.paymentMode = paymentMode;
        record.notes = notes;

        editId = null;

        document.getElementById("addBtn").textContent =
            "Save Record";
    }


    function clearForm() 
    {

        document.getElementById("expenseDate").value = "";
        document.getElementById("amount").value = "";
        document.getElementById("category").value = "";
        document.getElementById("subCategory").innerHTML =
            '<option value="">Select Sub Category</option>';

        document.getElementById("paymentMode").value = "";
        document.getElementById("notes").value = "";

        document.getElementById("addBtn").textContent =
            "Save Record";

        editId = null;
    }

    saveRecords();

    renderTable();

    clearForm();
});






const exportBtn = document.getElementById("exportBtn");

exportBtn.addEventListener("click", () => exportToExcel(records));





const backupBtn =
    document.getElementById("backupBtn");

backupBtn.addEventListener(
    "click",
    backupData
);



const restoreBtn = document.getElementById("restoreBtn");

const restoreFile = document.getElementById("restoreFile");


document
    .getElementById("category")
    .addEventListener("change", function() {
        //Temp
        console.log("Category Changed");

        populateSubCategories(this.value);

        
    });

document
    .getElementById("categoryFilter")
    .addEventListener("change",renderTable);

document
    .getElementById("searchBox")
    .addEventListener("input", renderTable);


// ---------------------- END ----------------------------------------//
renderTable();



editId = null;

