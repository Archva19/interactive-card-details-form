import { useContext } from "react";
import { Controller } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { MyContext } from "../App";
import type { InpProps } from "./Form";

export default function CardNumberInp({control, errors}:InpProps) {
  const context = useContext(MyContext);
  return (
    <>
      <div className="w-full flex flex-col gap-2.25">
        <label
          className="font-medium text-[12px] tracking-[2px]"
          htmlFor="cardNumber"
        >
          CARD NUMBER
        </label>

        <div className="w-full relative">
          <Controller
            name="cardNumber"
            control={control}
            rules={{
              required: "Can't be blank",
              validate: (value) =>
                value?.replaceAll(" ", "").length === 16 ||
                "Wrong format, incomplete number",
            }}
            render={({ field: { onChange, value } }) => (
              <IMaskInput
                className={`w-full border rounded-lg py-2.75 px-4 outline-none ${
                  errors.cardNumber ? "border-[#FF5050]" : "border-[#DFDEE0]"
                }`}
                id="cardNumber"
                mask="0000 0000 0000 0000"
                placeholder="e.g. 1234 5678 9123 0000"
                value={value || ""}
                onAccept={(_, mask) => {
                  onChange(mask._value);
                  context?.setCardNumber(mask._value);
                }}
              />
            )}
          />

          {errors.cardNumber && (
            <p className="text-[#FF5050] absolute top-12 text-[12px] font-medium">
              {errors.cardNumber.message}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
