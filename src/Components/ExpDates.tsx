import ExpDateMonthInp from "./ExpDateMonthInp";
import ExpDateYearInp from "./ExpDateYearInp";
import type { InpProps } from "./Form";

export default function ExpDates({ control, errors }:InpProps) {
  return (
    <>
      <div className="flex flex-col gap-2.25">
        <label className="font-medium text-[12px] tracking-[2px]">
          Exp. Date (MM/YY)
        </label>
        <div className="flex gap-2.5">
          <ExpDateMonthInp control={control} errors={errors} />
          <ExpDateYearInp control={control} errors={errors}/>
        </div>
      </div>
    </>
  );
}
