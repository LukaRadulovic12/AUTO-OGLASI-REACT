import { useState, useEffect } from "react";
import "./SearchField.css";
import POSTHelperFunction from "../../util/helperFunctions/POSTHelperFunction.js";
function Field({ field }) {
  // 1. Ovde čuvamo vrednosti koje stignu sa servera
  const [enumValues, setEnumValues] = useState([]);

  // 2. useEffect se pokreće samo JEDNOM kada se komponenta pojavi na ekranu
  useEffect(() => {
    async function fetchEnumValues() {
      if (field.DATA_TYPE !== "enum") return;

      try {
        const dataEnumValues =
          (await POSTHelperFunction(
            "http://localhost:3000/api/offers/enum-values",
            { columnName: field.COLUMN_NAME },
          )) || [];

        const cleanValues = dataEnumValues.flatMap((item) => {
          const match = item.COLUMN_TYPE.match(/enum\((.*)\)/);
          if (!match) return [];
          return match[1]
            .split(",")
            .map((v) => v.replace(/'/g, ""))
            .filter((v) => v !== "");
        });

        // Čuvamo podatke u stanje
        setEnumValues(cleanValues);
      } catch (error) {
        console.error("Greška pri osvežavanju podataka:", error);
      }
    }

    fetchEnumValues();
  }, [field.COLUMN_NAME, field.DATA_TYPE]); // Pokreće se ponovo samo ako se promeni polje

  // 3. Određujemo šta prikazujemo na ekranu
  let element;

  switch (field.DATA_TYPE) {
    case "varchar":
      element = <input type="text" name={field.COLUMN_NAME} />;
      break;
    case "int":
      element = <input type="number" name={field.COLUMN_NAME} />;
      break;
    case "enum":
      // Prikazujemo padajući meni sa vrednostima iz stanja
      element = (
        <select name={field.COLUMN_NAME}>
          {enumValues.map((val, index) => (
            <option key={index} value={val}>
              {val}
            </option>
          ))}
        </select>
      );
      break;
    case "tinyint":
      element = <input type="checkbox" name={field.COLUMN_NAME} />;
      break;
    default:
      element = null;
      break;
  }

  return (
    <div className="field-container">
      <label>{field.COLUMN_NAME}</label>
      {element}
    </div>
  );
}

export default Field;
