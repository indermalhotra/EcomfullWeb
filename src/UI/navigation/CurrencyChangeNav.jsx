import { useState } from "react"

function CurrencyChangeNav() {
    const [currency, setCurrency] = useState("US")
    return (
        <div className="relative group">
            <div className="cursor-pointer">{currency} <span className="text-xs group-hover:rotate-180 inline-block transition-transform duration-200">▼</span></div>
            <div className="absolute top-[20px] p-2 pointer-events-none bg-white text-gray-800 shadow-md opacity-0   transition-all duration-300 translate-y-[10px] group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-[0px]">
                <div onClick={() => setCurrency("RS")} className="cursor-pointer">RS</div>
                <div onClick={() => setCurrency("EU")} className="cursor-pointer">EU</div>
                <div onClick={() => setCurrency("US")} className="cursor-pointer">US</div>
            </div>
        </div>
    )
}

export default CurrencyChangeNav
