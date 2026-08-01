import { useContext } from "react"
import { MyContext } from "../App"

export default function CardBackDesign() {
    const context = useContext(MyContext);
  return (
    <>
        <div className = "absolute w-[76.26%] aspect-[1.82/1] bg-linear-[#FFFFFF,#D2D3D9] rounded-md flex flex-col gap-[9.79%] items-center top-8 right-4 max-w-111.75 md:-bottom-5.75 md:top-auto md:right-4 xl:ml-10 xl:right-auto xl:w-111.75 xl:top-117.25 min-[1440px]:left-54.5">
            <div className = "mt-[5.153%] h-[22.03%] w-full bg-[#2F2F2F]"></div>
            <div className = "rounded-sm bg-[#ADB5BE] w-[80.76%] aspect-[7.76/1] tracking-[1.29px] text-[9px] text-[white] font-medium flex justify-end items-center pr-[10.79px] min-[400px]:text-[14px]">{context?.CVC}</div>
            <div className = "flex flex-col gap-1.75 mt-[7.38] justify-center">
                <div className = "w-full h-1 flex gap-1.5 justify-center">
                    <div className = "bg-[#ADB5BE] w-28.75 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-5.5 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-5.5 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-2.25 rounded-sm"></div>
                </div>
                <div className = "w-full h-1 flex gap-1.5 justify-center">
                    <div className = "bg-[#ADB5BE] w-5.5 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-15 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-11.5 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-2.25 rounded-sm"></div>
                </div>
                <div className = "w-full h-1 flex gap-1.5 justify-center">
                    <div className = "bg-[#ADB5BE] w-2.25 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-5.5 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-5.5 rounded-sm"></div>
                    <div className = "bg-[#ADB5BE] w-28.75 rounded-sm"></div>
                </div>
            </div>
        </div>
    </>
  )
}
