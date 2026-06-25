function set_new_category(category){
    categories.push(category)  
    localStorage.setItem("categories", JSON.stringify(categories))   
    console.log("New categories after insert: ", categories) 
}

function set_new_transection(new_transection){
    console.log("New Transection and type: ", new_transection, typeof(new_transection))
    transections.push(new_transection)
    console.log("transections added: ", transections)
    localStorage.setItem("transections", JSON.stringify(transections))
    console.log("New Transection data after insert: ", transections) 
}
