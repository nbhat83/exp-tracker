function updateDashboard() {

    document.getElementById("totalRecords").textContent =
        records.length;

    const total = records.reduce(
        (sum, record) =>
            sum + Number(record.amount || 0),
        0
    );

    document.getElementById("totalAmount").textContent =
        total.toLocaleString();
    
    const today = new Date();

    const currentMonth =
        today.getMonth();

    const currentYear =
        today.getFullYear();

    const monthlyTotal =
        records
            .filter(record => {

                const date =
                    new Date(
                        record.expenseDate
                    );

                return (
                    date.getMonth() === currentMonth &&
                    date.getFullYear() === currentYear
                );

            })
            .reduce(
                (sum, record) =>
                    sum +
                    Number(
                        record.amount || 0
                    ),
                0
            );

    document.getElementById(
        "monthlyAmount"
    ).textContent =
        monthlyTotal.toLocaleString();

    updateCategorySummary();
}

function updateCategorySummary() {

    const summaryContainer =
        document.getElementById(
            "categorySummary"
        );

    summaryContainer.innerHTML = "";

    const categoryTotals = {};

    records.forEach(record => {

        const category =
            record.category;

        const amount =
            Number(record.amount || 0);

        if (!categoryTotals[category]) {

            categoryTotals[category] = 0;
        }

        categoryTotals[category] += amount;

    });

    Object.entries(categoryTotals)
        .sort((a, b) => b[1] - a[1])
        .forEach(([category, amount]) => {

            const row =
                document.createElement("div");

            row.className =
                "summary-row";

            row.innerHTML = `
                <span>${category}</span>
                <strong>₹${amount.toLocaleString()}</strong>
            `;

            summaryContainer.appendChild(
                row
            );
        });
}