import { useEffect, useState } from "react";
import Field from "../searchField/SearchField";
import "./AddOfferForm.css";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";
import POSTHelperFunction from "../../util/helperFunctions/POSTHelperFunction.js";

function AddOfferForm() {
  const [fields, setFields] = useState([]);
  useEffect(() => {
    GETHelperFunction("http://localhost:3000/api/offers/fields").then((data) =>
      setFields(data || []),
    );
  }, []);
  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const data = Object.fromEntries(formData.entries());

    const dataOffer = await POSTHelperFunction(
      "http://localhost:3000/api/offers/",
      data,
    );
    if (!dataOffer) return;
    dataOffer.promo = formData.has('promo') ? 1 : 0; 
    console.log(dataOffer);
  }

  return (
    <form action="" id="add-offer-form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <Field field={field} key={field.COLUMN_NAME} />
      ))}
      <button type="submit">ADD OFFER</button>
    </form>
  );
}

export default AddOfferForm;
