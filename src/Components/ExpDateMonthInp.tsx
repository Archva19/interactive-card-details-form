import { Controller } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { MyContext } from "../App";
import { useContext } from "react";
import type { InpProps } from "./Form";

export default function ExpDateMonthInp({ control, errors }:InpProps) {
  const context = useContext(MyContext);
  return (
    <>
      <div className="w-18 relative xl:w-20">
        <Controller
          name="expDateMonth"
          control={control}
          rules={{
            required: "Can't be blank",
            validate: (value) => {
              const num = Number(value);
              return (
                (num >= 1 && num <= 12 && value?.length === 2) ||
                "Invalid month"
              );
            },
          }}
          render={({ field: { onChange, value } }) => (
            <IMaskInput
              className={`w-full border rounded-lg py-2.75 px-4 outline-none ${
                errors.expDateMonth ? "border-[#FF5050]" : "border-[#DFDEE0]"
              }`}
              mask="00"
              placeholder="MM"
              value={value || ""}
              onAccept={(_, mask) => {
                onChange(mask._value);
                context?.setExpDateMonth(mask._value);
              }}
            />
          )}
        />

        {errors.expDateMonth && (
          <p className="text-[#FF5050] absolute top-12 text-[10px] font-medium xl:text-[12px] w-21">
            {errors.expDateMonth.message}
          </p>
        )}
      </div>
    </>
  );
}
