function SearchField({ field }) {
    let element;
  switch (field.DATA_TYPE) {
    case "varchar":
        element = <input type="text" />
      break;

    default:
      break;
  }
  return (
    <div className="field-container">
      <label htmlFor="">{field.COLUMN_NAME}</label>
      {element}
    </div>
  );
}

export default SearchField;
