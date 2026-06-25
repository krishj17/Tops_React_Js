import { useState } from "react"

function form(){
    const [Items, setItems] = useState(["Laptop", "Mobile"]);
    const [Item, setItem] = useState(""); // Temperary set item
    const [edit, setEdit] = useState(null)

    const handleChange = (e) => {
        console.log(e.target)
        setItem(e.target.value)
    }
    const AddItem = (e) =>{
        e.preventDefault();
        const NewItemArr = [...Items, Item]
        console.log(Item, NewItemArr)
        setItems(NewItemArr) // store new array.
        setItem("") // reset item.
    }
    const handleDelete = (idx)=>{
        const NewItemArr = Items.filter((item, i)=> i !== idx);
        setItems(NewItemArr);
        console.log("Items after delete: ", Items)
    }
    const handleUpdate = (idx)=>{
        console.log(Items[idx])
        setItem(Items[idx])
        setEdit(idx)
    }
    const UpdateItem = (e) => {
        e.preventDefault();
        let NewArr = [...Items]
        NewArr[edit] = Item;
        setItems(NewArr) // store new array.
        setItem("") // reset item.
        setEdit(null)
    }
    
    return (
        <>
            <div>
                <fieldset className="border border-2 p-4">
                    <legend>Add Product Form</legend>
                    <form>
                        <div className="form-group border border-2 p-4 d-flex justify-content-center" >
                            <label htmlFor="item-label">Item:</label>
                            <input type="text" className="form-input" onChange={handleChange} value={Item}/>
                            <div>
                                { 
                                    edit == null 
                                    ? <button onClick={AddItem}>Add</button>
                                    : <button onClick={UpdateItem}>Update</button>
                                }
                            </div>
                        </div>
                    </form>
                    <div>
                        <ul>
                            {
                                Items.map((Item, idx)=>(
                                    <div key={idx} className="d-flex">
                                        <li>{Item}</li>
                                        <button onClick={() => (handleDelete(idx))}>Delete</button>
                                        <button onClick={() => (handleUpdate(idx))}>Update</button>
                                    </div>
                                ))
                            }
                        </ul>
                    </div>
                </fieldset>
            </div>
        </>
    )
}

export default form