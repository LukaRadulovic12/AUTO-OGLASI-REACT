import { useEffect, useState } from "react";
import Field from "../searchField/SearchField";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";

function SearchBlock() {
  const [fields, setFields] = useState([]);
  useEffect(() => {
    GETHelperFunction("http://localhost:3000/api/offers/fields").then((data) =>
      setFields(data || []),
    );
  }, []);
  return (
    <form action="" id="search-form">
      {fields.map((field) => (
        <Field key={field.COLUMN_NAME} field={field} />
      ))}
    </form>
  );
}

export default SearchBlock;
