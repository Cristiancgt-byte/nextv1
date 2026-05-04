import Props from "./props";
import { useAppContext } from "../contexto/AppContext";

export default function uno() {
    const { nombre } = useAppContext();    

  return (

    <div>
      uno

      <Props nombre="este es un props" />
      {nombre}
    </div>
    
    
  );
}