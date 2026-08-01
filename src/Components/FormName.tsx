import { useContext } from "react";
import { MyContext } from "../App";
import type { FormNameProps } from "./Form";

export default function FormName({ register, errors }:FormNameProps) {
  const context = useContext(MyContext);
  return (
    <>
      <div className="w-full flex flex-col gap-2.25">
        <label
          className="font-medium text-[12px] tracking-[2px]"
          htmlFor="cardholderName"
        >
          CARDHOLDER NAME
        </label>
        <div className="w-full relative">
          <input
            className={`w-full border rounded-lg py-2.75 px-4 outline-none ${errors.name ? "border-[#FF5050]" : "border-[#DFDEE0]"}`}
            id="cardholderName"
            type="text"
            placeholder="e.g. Jane Appleseed"
            {...register("name", {
              required: "Can't be blank",
              maxLength: {
                value: 50,
                message: "Input is too long",
              },
              pattern: {
                value: /^[a-zA-ZÀ-ÿ\s'.-]+$/,
                message: "Wrong format, letters only",
              },
              onChange: (e) => {
                context?.setFormName(e.target.value);
              },
            })}
          />
          {errors.name && (
            <p className="text-[#FF5050] absolute top-12 text-[12px] font-medium">
              {errors.name.message}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
