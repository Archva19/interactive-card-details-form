import { useContext } from "react";
import { Controller } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { MyContext } from "../App";
import type { InpProps } from "./Form";

export default function CVCinp({ errors, control }:InpProps) {
  const context = useContext(MyContext);
  return (
    <>
      <div className="w-full flex flex-col gap-2.25">
        <label className="font-medium text-[12px] tracking-[2px]" htmlFor="CVC">
          CVC
        </label>

        <div className="w-full relative">
          <Controller
            name="CVC"
            control={control}
            rules={{
              required: "Can't be blank",
              validate: (value) => value?.length === 3 || "Incomplete number",
            }}
            render={({ field: { onChange, value } }) => (
              <IMaskInput
                className={`w-full border rounded-lg py-2.75 px-4 outline-none ${
                  errors.CVC ? "border-[#FF5050]" : "border-[#DFDEE0]"
                }`}
                id="CVC"
                mask="000"
                placeholder="e.g. 123"
                value={value || ""}
                onAccept={(_, mask) => {
                  onChange(mask._value);
                  context?.setCVC(mask._value);
                }}
              />
            )}
          />

          {errors.CVC && (
            <p className="text-[#FF5050] absolute top-12 text-[10px] font-medium xl:text-[12px]">
              {errors.CVC.message}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
