import '../style.css'

function Navbar(){
    return (
        <>
            <div class="bg-white flex w-fit h-fit justify-center items-center mx-auto rounded-full mt-3 outline outline-black">
                <div>
                    <a href="" class="block m-2 px-4 py-2 rounded-full transition-all duration-500 ease-in-out hover:bg-red-200">Home</a>
                </div>
                <div>
                    <a href="" class="block m-2 px-4 py-2 rounded-full transition-all duration-500 ease-in-out hover:bg-red-200">About</a>
                </div>
                <div>
                    <a href="" class="block m-2 px-4 py-2 rounded-full transition-all duration-500 ease-in-out hover:bg-red-200">Projects</a>
                </div>
                <div>
                    <a href="" class="block m-2 px-4 py-2 rounded-full transition-all duration-500 ease-in-out hover:bg-red-200">Contact</a>
                </div>
            </div>
        </>
    )
}

export default Navbar