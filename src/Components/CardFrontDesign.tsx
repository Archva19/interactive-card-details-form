import { useContext } from "react";
import { MyContext } from "../App";

export default function CardFrontDesign() {
  const context = useContext(MyContext);
  return (
    <>
      <div className="bg-[url('/bg-card-front.webp')] bg-no-repeat bg-cover w-[76.26%] aspect-[1.82/1] absolute z-10 -bottom-10.75 left-4 rounded-md gap-2.5 px-4.75 max-w-111.75 min-[400px]:px-8 xl:w-111.75 xl:top-46.75 xl:left-41">
        <div className="mt-[7.12%] w-full gap-[3.84%] flex items-center ">
          <div className="bg-white w-[11.27%] aspect-square rounded-[50%]"></div>
          <div className="border border-white w-[5.07%] h-[8.59%] aspect-square rounded-[50%]"></div>
        </div>
        <div className = "mt-[14.97%]">
            <p className = "text-white font-normal text-[18px] tracking-[2.2px] min-[550px]:text-[28px]">{context?.cardNumber}</p>
        </div>
        <div className = "flex items-center justify-between mt-[6.88%] text-[9px] text-white tracking-[1.29px] min-[400px]:text-[14px]">
            <p>{context?.formName.toUpperCase()}</p>
            <p>{context?.expDateMonth}<span>/</span>{context?.expDateYear}</p>
        </div>
      </div>
    </>
  );
}
