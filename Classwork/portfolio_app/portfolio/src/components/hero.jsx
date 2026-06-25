
function Hero(){
    return (
        <>
            <div class="flex bg-white mt-7 px-2">
                <div className="about-text flex flex-col gap-y-5">
                    <h1 className='text-5xl text-red-900'>Krish J</h1>
                    <h2 className='text-2xl text-gray-900'>A Full Stack Developer and Designer based in India
                    </h2>
                    <p className='text-gray-600'>Full-stack developer with a passion for turning code into seamless <br></br>user experiences!</p>
                    <div> 
                        <button className='border-2 px-6 py-3 border-gray-600 hover:border-white m-2 rounded-full transition-all 
                            duration-400 ease-in-out hover:bg-red-400
                        '>View CV</button>
                    </div>
                </div>
                <div className="about-img">
                    <img src="https://portfolio-gurjot-ahluwalia.vercel.app/hero.png" alt=""  className=' h-70 w-70' />
                </div>
            </div> 
        </>
    )
}

export default Hero