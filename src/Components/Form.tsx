import { useForm, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";
import FormName from "./FormName";
import CardNumberInp from "./CardNumberInp";
import ExpDates from "./ExpDates";
import CVCinp from "./CVCinp";
import { useContext } from "react";
import { MyContext } from "../App";


type FormData = {
  name: string;
  cardNumber: string;
  expDateMonth: string;
  expDateYear: string;
  CVC: string;
};

export interface FormNameProps {
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
}

export interface InpProps {
  control: Control<FormData>;
  errors: FieldErrors<FormData>;
}

export default function Form() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>();

  function onSubmit() {
    context?.setLastWindowVis(true);
  }

  const context = useContext(MyContext);

  return (
    <>
      {!context?.lastWindowVis && (
        <div className="mt-22.75 w-[87.2%] mx-auto xl:min-w-95.25 xl:max-w-95.25 xl:mt-0 xl:mx-0">
          <form
            className="w-full flex flex-col gap-6.5"
            onSubmit={handleSubmit(onSubmit)}
          >
            <FormName register={register} errors={errors} />
            <CardNumberInp control={control} errors={errors} />

            <div className="w-full flex gap-2.75 xl:gap-5">
              <ExpDates control={control} errors={errors} />
              <CVCinp control={control} errors={errors} />
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-3.75 flex items-center justify-center bg-[#21092F] text-white rounded-lg text-[18px] font-medium cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
