import { useEffect, useState } from "react";
import SearchField from "../searchField/SearchField";

function SearchBlock() {
  const [fields, setFields] = useState([]);
  useEffect(() => {
    fetch("http://127.0.0.1:3000/api/offers/search-filters")
      .then((res) => res.json())
      .then((data) => setFields(data));
  }, []);
  return (
    <form action="" id="search-form">
      {fields.map((field) => (
        <SearchField field={field} />
      ))}
    </form>
  );
}

export default SearchBlock;
