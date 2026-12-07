function populateSubCategories(category) {

            console.log("Category:", category);

            const subCategory = document.getElementById("subCategory");

            subCategory.innerHTML ='<option value="">Select Sub Category</option>';

            //Temp logging 
        
             console.log(category);
             console.log(categoryMap[category]);    
        
        
                if(categoryMap[category]) {

                    categoryMap[category]
                        .forEach(item => {
                            // Temp Log
                            console.log("Adding:", item);

                            const option =
                                document.createElement("option");

                            option.value = item;

                            option.textContent = item;

                            subCategory.appendChild(option);
                        });
                    }
        }

function updateCategoryFilter() {

    const filter =
        document.getElementById(
            "categoryFilter"
        );

    const currentValue =
        filter.value;

    filter.innerHTML =
        '<option value="">All Categories</option>';

    const categories =
        [...new Set(
            records.map(
                r => r.category
            )
        )];

    categories.forEach(category => {

        const option =
            document.createElement("option");

        option.value = category;

        option.textContent = category;

        filter.appendChild(option);
    });

    filter.value = currentValue;
}