function Menu({ words }) {
    return (
        <div className="h-min-[100vh] w-screen  ">
            <div className="w-full h-full"> 
                <div className="w-fit m-auto text-center p-20">
                    <h2 className="text-4xl font-bold pb-5 text-third bg-third rounded-full w-[50%] m-auto flex items-center justify-center">{words.menu.title}</h2>
                    <p className="pt-3">{words.menu.description}</p>
                </div>
                <div>

                </div>
            </div>
        </div>
    )
}
export default Menu