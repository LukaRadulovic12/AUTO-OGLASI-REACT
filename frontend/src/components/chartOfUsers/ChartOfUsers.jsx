import { useState, useEffect } from "react";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./ChartOfUsers.css";

function ChartOfUsers() {
  const [dates, setDates] = useState([]);

  useEffect(() => {
    // Promijenite adresu na vaš stvarni API link
    GETHelperFunction("http://localhost:3000/api/users/creation-dates")
      .then((rawDates = []) => {
        console.log("Sirovi podaci sa API-ja:", rawDates);

        // --- TRANSFORMACIJA PODATAKA ---
        // Brojimo koliko se puta koji datum/vrijeme pojavljuje
        const counts = {};

        rawDates.forEach((dateString) => {
          const date = new Date(dateString);

          // Formatirati ćemo ispis kao Sat:Minuta:Sekunda (npr. "19:13:21")
          // Ako imate različite dane, ovdje možete staviti npr. date.toLocaleDateString()
          const formatiranDatum = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });

          // Ako već postoji taj termin, dodaj 1, ako ne postoji, kreni od 1
          counts[formatiranDatum] = (counts[formatiranDatum] || 0) + 1;
        });

        // Pretvaramo objekat { "19:13:21": 15 } u niz [ { prikazDatuma: "19:13:21", brojKorisnika: 15 } ]
        const grafikonPodaci = Object.keys(counts).map((kljuc) => {
          return {
            prikazDatuma: kljuc,
            brojKorisnika: counts[kljuc],
          };
        });

        // Sortiramo podatke hronološki da grafikon ide s lijeva na desno
        grafikonPodaci.sort((a, b) =>
          a.prikazDatuma.localeCompare(b.prikazDatuma),
        );

        console.log("Podaci pripremljeni za grafikon:", grafikonPodaci);
        setDates(grafikonPodaci);
      })
      .catch((error) => {
        console.error("Greška sa API-jem:", error.message);
      });
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "70vh",
        backgroundColor: "transparent",
        padding: "20px",
        borderRadius: "8px",
      }}
    >
      <h3>Grafikon kreiranja oglasa</h3>
      <ResponsiveContainer width="100%" height="90%">
        <AreaChart
          data={dates}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          {/* Sada su ključevi "prikazDatuma" i "brojKorisnika" ispravno popunjeni */}
          <XAxis dataKey="prikazDatuma" />
          <YAxis allowDecimals={false} />{" "}
          {/* allowDecimals sprječava prikaz decimalnih ljudi (npr. 1.5 korisnika) */}
          <Tooltip />
          <Area
            type="monotone"
            dataKey="brojKorisnika"
            stroke="#8884d8"
            fill="#8884d8"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartOfUsers;
