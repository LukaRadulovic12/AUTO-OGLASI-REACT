// uneti samo rutu umesto celog urla
// i zameniti svuda u kodu da se koristi helper umesto fetcha

// korisnicki profil sa brisanjem postojecih oglasa i omiljenim oglasima
// pojedinacne stranice oglasa
// filter
// paginacija
// tabela urla za slike

export async function GETHelperFunction(url, params = {}, customHeaders = {}) {
  try {
    const token = await cookieStore.get("sessionToken");
    if (token) {
      const queryString = new URLSearchParams(params).toString();
      const finalUrl = queryString ? `${url}?${queryString}` : url;

      const response = await fetch(finalUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...customHeaders,
          authorization: token.value,
        },
        credentials: "include",
      });
      return await response.json();
    }

    const queryString = new URLSearchParams(params).toString();
    const finalUrl = queryString ? `${url}?${queryString}` : url;

    const response = await fetch(finalUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...customHeaders,
      },
      credentials: "include",
    });
    console.log(response)

    return await response.json();
  } catch (error) {
    // console.error(`GET request to ${url} failed:`, error.message);
    // throw error;
  }
}
