async function POSTHelperFunction(url, data = {}, customHeaders = {}) {
  try {
    // 1. Prvo sačekajte (await) da cookieStore vrati token objekat
    const tokenCookie = await cookieStore.get("sessionToken");

    // Provjerite da li kolačić uopšte postoji prije nego mu pristupite .value
    if (tokenCookie && tokenCookie.value) {
      const response = await fetch(url, {
        method: "POST", // Dodani navodnici
        headers: {
          "Content-Type": "application/json",
          ...customHeaders,
          authorization: `${tokenCookie.value}`, // Najčešća praksa za auth tokene
        },
        credentials: "include", // Dodani navodnici
        body: JSON.stringify(data),
      });

      // Provjera HTTP statusa (npr. 4xx ili 5xx greške)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      return await response.json();
    } else {
      // Slučaj kada token ne postoji u kolačićima
      const response = await fetch(url, {
        method: "POST", // Dodani navodnici
        headers: {
          "Content-Type": "application/json",
          ...customHeaders,
        },
        credentials: "include", // Dodani navodnici
        body: JSON.stringify(data),
      });


      return await response.json();
    }
  } catch (error) {
    // console.error("POSTHelperFunction ulovio grešku:", error);
    // throw error;
  }
}

export default POSTHelperFunction;
