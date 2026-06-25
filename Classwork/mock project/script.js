const categories = JSON.parse(localStorage.getItem('categories')) || [];
const transections = JSON.parse(localStorage.getItem('transections')) || [];

document.addEventListener("DOMContentLoaded", ()=>{    
    populate_select_categories();
    populate_filter_categories();
    populate_transection_table(transections);
    update_totals();        
})


function populate_filter_categories(){
    let str = ``;
    categories.forEach(category => {
        str += `
            <button class="badge rounded-pill text-bg-secondary tag-pill" onclick="apply_filter('${category}')">${category}</button>
        `;
    });
    document.querySelector("#filter_categories_container").innerHTML = str;
}
function populate_select_categories(){
    let str = `<option>-Select-</option>`;
    categories.forEach(category => {
        str += `
            <option>${category}</option>
        `;
    });
    document.querySelector("#category_options_list").innerHTML = str;
}
function populate_transection_table(transections){
    let transection_table_body = document.querySelector("#transection_table_body");
    transection_table_body.innerHTML = ""
    let str = ``;

    transections.forEach(transection =>{
        const dateString = new Date(transection.date).toLocaleDateString();
        str += `
            <tr>
                <td>${transection.title}</td>
                <td>${transection.category}</td>
                <td>${transection.type}</td>
                <td>${transection.amount}</td>
                <td>${dateString}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="update_item(${transection.date})">Update</button>
                    <button class="btn btn-sm btn-danger" onclick="delete_item(${transection.date})">Delete</button>
                </td>
            </tr>
        `;
    })
    transection_table_body.innerHTML = str;
    
}



const form = document.querySelector("#formBox");

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const formData = new FormData(form)
    console.log(formData)
    // Validate Data
    let data = validate_form_data(formData)
    // Set date
    const timestamp = Date.now();
    data.object.date = timestamp;
    
    // Check if valid, then save data.
    if(data.error!=null){
        return alert(data.error)
    } else{
        console.log("data to save:", data)
        // Store Transection
        set_new_transection(data.object)
        console.log("Data saved!")
        // Reset form
        form.reset()
        alert("Transection Details Saved!")
    };    
    window.location.reload()
});

function validate_form_data(formData){
    let title = formData.get("title")
    let amount = formData.get("amount")
    let category = formData.get("category")
    let type = formData.get("type")
    let person = formData.get("person")
    let split_amount = formData.get("split_amount")
    console.log(person, split_amount)
    let error = null
    if(title=="" || title.length>50){
        error = "Invalid Title"
    }
    if(amount=="" || amount<=0 || amount>=10000000){
        error = "Invalid Amount"
    }
    if(category=="-Select-"){
        error = "Please select valid category."
    }
    if(type==null){
        error = "Invalid Transecton Type"
    }
    if(person.length>50){
        error = "Inalid Person name"
    }
    if(split_amount!=""){
        if(split_amount<=0 || split_amount>=10000000){
            error = "Invalid Amount" 
        }
    }

    let obj = {
        "title": title,
        "amount": amount,
        "category": category,
        "type": type,
        "date" : null,
        "splits": []
    }
    if(error == null && person!="" && split_amount!="" && status!=""){
        obj.splits.push({"person": person, "split_amount":split_amount, "status": status})
    }

    return {
        "error": error,
        "object": obj
    }
}



function update_item(timestamp) {
    let transaction = transections.find(t => t.date === timestamp);
    if (!transaction) return;

    const formBox = document.querySelector("#formBox");
    formBox.classList.add("show")

    formBox.querySelector("#save_item_btn").classList.add("d-none")
    formBox.querySelector("#update_item_btn").classList.remove("d-none")

    document.querySelector("#titleBox").value = transaction.title;
    document.querySelector("#amountBox").value = transaction.amount;
    document.querySelector("#category_options_list").value = transaction.category;
    document.querySelector("#dateBox").value = transaction.date;


    let targetRadio = document.querySelector(`input[name="type"][value="${transaction.type}"]`);
    if (targetRadio) {
        targetRadio.checked = true;
    }
}

document.querySelector("#update_item_btn").addEventListener("click", ()=>{
    const formData = new FormData(form)
    let data = validate_form_data(formData)
    let date = document.querySelector("#dateBox").value;
    console.log(date)

    if(data.error!=null){
        return alert(data.error)
    } else{
        // Store Transection
        let transection_data = null;

        // Delete old transection
        let new_transection_array = transections.filter((item)=>{
            return item.date != date
        })
        console.log("old arr: ", new_transection_array)

        // Add Date
        const timestamp = Date.now();
        data.object.date = timestamp;

        // Insert updated transection
        new_transection_array.push(data.object)

        localStorage.setItem("transections", JSON.stringify(new_transection_array))
        console.log("After Update: ", new_transection_array)

        // Reset form
        form.reset()
        alert("Transection Details Saved!")
    };    
    window.location.reload()
})

function delete_item(date){
    let transection_data = null;
    let updated = transections.filter((item)=>{
        return item.date !== date
    })
    localStorage.setItem("transections", JSON.stringify(updated))
    console.log("Array after pop: ", updated)
    window.location.reload();
};


// Filter Transections
function apply_filter(category){
    console.log(category)
    let filtered_transections = transections.filter((item)=>{
        return item.category == category
    })
    console.log(filtered_transections)
    populate_transection_table(filtered_transections)
}

document.querySelector("#add_row_btn").addEventListener("click", ()=>{

})


function update_totals() {
    let income = 0;
    let expense = 0;

    transections.forEach(item => {
        let amount = Number(item.amount);

        if (item.type === "income") {
            income += amount;
        } else {
            expense += amount;
        }
    });

    document.querySelector("#total_income").innerText = `₹${income}`;
    document.querySelector("#total_expense").innerText = `₹${expense}`;
    document.querySelector("#total_saved").innerText = `₹${income - expense}`;
}