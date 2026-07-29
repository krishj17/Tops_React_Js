import { useRef } from "react";

function RefactoredForm() {
    const messageRef = useRef(null);

    return (
        <div className="w-max">
            <h2 className="text-xl font-bold text-center">Feedback Form</h2>
            <div className="flex flex-col">
                <input type="text" placeholder="name" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                />
                <input type="text" placeholder="message" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                    ref={messageRef}
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={()=> {
                        messageRef.current.focus();
                    }}
                >Focus</button>
            </div>
        </div>
    )
}

export default RefactoredForm