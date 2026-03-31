const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Page", path: "/pages" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
]
function LogoNav() {

    const allLinks = navLinks.map(link => (<li key={link.name} className="pb-1 relative cursor-pointer
        after:content-[''] 
        after:absolute 
        after:w-0 
        after:h-[2px] 
        after:bg-orange-400 
        after:left-1/2
        after:-translate-x-1/2
        after:bottom-0
        after:transition-all
        after:duration-300
        hover:after:w-full
        ">{link.name}</li>))
        
    return (
        <div className="w-full">
            <div className="container m-auto py-8 flex justify-between items-center">
                <div><img src="logo.png" alt="logo" /></div>
                <ul className="flex text-xl font-[600] gap-x-6">
                    {allLinks}
                </ul>
                <div>3</div>
            </div>
        </div>
    )
}

export default LogoNav
