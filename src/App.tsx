import { createContext, useState } from "react";
import Main from "./Components/Main";

interface ContextType{
   lastWindowVis:boolean,
    setLastWindowVis:(value:boolean) => void,
    formName:string,
    setFormName:(value:string) => void,
    cardNumber:string,
    setCardNumber:(value:string) => void,
    expDateYear:string,
    setExpDateYear:(value:string) => void,
    expDateMonth:string,
    setExpDateMonth:(value:string) => void,
    CVC:string,
    setCVC:(value:string) => void,
}

export const MyContext = createContext<ContextType | null>(null);

function App() {
  const [lastWindowVis, setLastWindowVis] = useState(false);
  const [formName, setFormName] = useState("JANE APPLESEED");
  const [cardNumber, setCardNumber] = useState("0000 0000 0000 0000");
  const [expDateYear, setExpDateYear] = useState("00");
  const [expDateMonth, setExpDateMonth] = useState("00");
  const [CVC, setCVC] = useState("000");

  const value:ContextType = {
    lastWindowVis,
    setLastWindowVis,
    formName,
    setFormName,
    cardNumber,
    setCardNumber,
    expDateYear,
    setExpDateYear,
    expDateMonth,
    setExpDateMonth,
    CVC,
    setCVC,
  };

  return (
    <>
      <MyContext.Provider value = {value}>
        <Main/>
      </MyContext.Provider>
    </>
  );
}

export default App;
