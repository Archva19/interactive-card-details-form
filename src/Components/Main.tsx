import Decorations from "./Decorations";
import Form from "./Form";
import ThankYouWindow from "./ThankYouWindow";

export default function Main() {
  return (
   <>
   <div className = "xl:flex xl:justify-between xl:items-center xl:pr-56.75 max-w-400 mx-auto">
    <Decorations/>
    <Form/>
    <ThankYouWindow/>
   </div>
   </>
  )
}
