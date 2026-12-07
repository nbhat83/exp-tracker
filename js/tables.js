function renderTable() {

    const searchText =
        document.getElementById("searchBox")?.value
            .toLowerCase() || "";
    
    const selectedCategory =
        document.getElementById("categoryFilter")?.value || "";

    tableBody.innerHTML = "";

    records
    .filter(record => {

        const matchesSearch =
            Object.values(record)
                .join(" ")
                .toLowerCase()
                .includes(searchText);

        const matchesCategory =
            selectedCategory === "" ||
            record.category === selectedCategory;

        return matchesSearch && matchesCategory;

    })
        .forEach(record => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${record.expenseDate}</td>
            <td>${record.amount}</td>
            <td>${record.category}</td>
            <td>${record.subCategory}</td>
            <td>${record.paymentMode}</td>
            <td>${record.notes}</td>
            <td>
                <button onclick="editRecord(${record.id})">Edit</button>
                <button onclick="deleteRecord(${record.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    updateCategoryFilter();
    updateDashboard();
}

/* 
Edit Record Function
*/

function editRecord(id) {

    const record =
        records.find(r => r.id === id);

    if (!record) return;

    document.getElementById("expenseDate").value =
        record.expenseDate;

    document.getElementById("amount").value =
        record.amount;

    document.getElementById("category").value =
        record.category;

    populateSubCategories(record.category);

    document.getElementById("subCategory").value =
        record.subCategory;

    document.getElementById("paymentMode").value =
        record.paymentMode;

    document.getElementById("notes").value =
        record.notes;

    editId = id;

    document.getElementById("addBtn").textContent =
        "Update Record";
}

// Delete Record Function


function deleteRecord(id) {

    records = records.filter(
        record => record.id !== id
    );

    saveRecords();

    renderTable();
}

// SortTable Function


function sortTable(column) {

    if (sortColumn === column) {

        sortDirection =
            sortDirection === "asc"
            ? "desc"
            : "asc";

    } else {

        sortColumn = column;
        sortDirection = "asc";
    }

    records.sort((a, b) => {

        let valueA = a[column];
        let valueB = b[column];

        if (!isNaN(valueA) && !isNaN(valueB)) {

            valueA = Number(valueA);
            valueB = Number(valueB);

        } else {

            valueA =
                String(valueA).toLowerCase();

            valueB =
                String(valueB).toLowerCase();
        }

        if (sortDirection === "asc") {

            return valueA > valueB ? 1 : -1;

        } else {

            return valueA < valueB ? 1 : -1;
        }
    });

    renderTable();
}