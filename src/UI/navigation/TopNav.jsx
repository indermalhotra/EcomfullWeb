import CurrencyChangeNav from "./CurrencyChangeNav"

function TopNav() {
    return (
        <div className="bg-gray-950 text-gray-200 ">
            <div className="container mx-auto py-2 flex justify-between">
                <div>Free shipping, 30-day return or refund guarantee.</div>
                <div className="flex gap-x-5 ">
                    <div>SIGN IN</div>
                    <div>FAQS</div>
                    <CurrencyChangeNav/>
                </div>
            </div>
        </div>
    )
}

export default TopNav