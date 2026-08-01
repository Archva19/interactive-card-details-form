import { useContext } from "react"
import { MyContext } from "../App"

export default function ThankYouWindow() {
    const context = useContext(MyContext);
  return (
    <>
    {
        context?.lastWindowVis &&    <div className="mt-22.75 w-[87.2%] mx-auto xl:mx-0 xl:min-w-95.25 xl:max-w-95.25 xl:mt-0 flex items-center justify-center flex-col">
            <div className = "bg-linear-[#6348FE,#610595] w-20 h-20 rounded-[50%] flex items-center justify-center" >
                <img src="Path.svg" alt="" />
            </div>
            <div className = "mt-8.75">
                <p className = "text-[28px] font-medium tracking-[3.42px]">THANK YOU!</p>
            </div>
            <div className = "mt-4">
                <p className = "text-[18px] font-medium text-[#8F8694]">We’ve added your card details</p>
            </div>
            <div className = "mt-12 w-full">
                <button className = "bg-[#21092F] w-full py-3.75 text-[18px] text-white font-medium rounded-lg cursor-pointer">Continue</button>
            </div>
        </div>
    }
    
    </>
  )
}
