const axios = require('axios');

const dataToInsert = [


    {
  "personalnummer": 323204,
  "aktuelleStatusgruppe": "Altersrentner",
  "alteStatusgruppe": "---",
  "name": "Eveline Siegler",
  "adresse": "c/o Frau Sandra Linz, Bernadottenstraße 165, 22605 Hamburg",
  "geschlecht": "weiblich",
  "familienstand": "ledig",
  "geburtsdatum": new Date("1943-07-17"),
  "geheiratetAm": null,
  "gesellschaft": "90",
  "versorgungsordnung": 76,
  "arbVerhRentTr": null,
  "unternehmenseintritt": new Date("1972-01-01"),
  "unternehmensaustritt": new Date("2000-12-31"),
  "ruhegeldfaehigAb": null,
  "rentenbeginn": new Date("2003-08-01"),
  "zusagedatum": null,
  "verstorbenAm": new Date("2040-10-31"),
  "bemerkung": ""
}






            ];
        // Axios POST request function
        // Axios POST request function
        async function insertData() {
          for (let i = 0; i < dataToInsert.length; i++) {
            const person = dataToInsert[i];
        
            try {
              const response = await axios.post(
                "http://localhost:4000/api/person",
                person
              );
        
              console.log(`✔️ Inserted personalnummer ${person.personalnummer}`);
            } catch (error) {
              // Wenn der Server geantwortet hat (HTTP-Fehlercode)
              if (error.response) {
                // 400 = existiert schon (so wie du es in deiner Route gebaut hast)
                if (error.response.status === 400) {
                  console.warn(
                    `⚠️ personalnummer ${person.personalnummer} exists – skipped`
                  );
                  continue; // optional, macht nur explizit "weiter" zur nächsten Person
                }
        
                // Andere HTTP-Fehler
                console.error(
                  `❌ HTTP ${error.response.status} for personalnummer ${person.personalnummer}:`,
                  error.response.data
                );
              } else {
                // Kein Response = z.B. Netzwerkfehler / Server nicht erreichbar
                console.error(
                  `❌ Network/Unknown error for personalnummer ${person.personalnummer}:`,
                  error.message
                );
              }
            }
          }
        
          console.log("✅ Import finished.");
        }
        
        
        // Call the function to insert data
        insertData();