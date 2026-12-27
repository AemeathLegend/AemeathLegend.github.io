import {
    currentSet,
    setCurrentSet,
    getcollectionprogress,
    getdata
} from "./collection.js";

/**
 * function for managing the set loading process when its needed
 * @param {*} path the path of the setFile json
 */
export async function loadSet(path) {
  try {
    if (!path) {
      console.error("No set path was supplied.");
      return;
    }
    setCurrentSet(path);
    console.log("Loading set:" + currentSet);
    await getasfile();
  }
  catch (error) {
    console.error("Failed to load set:" + error);
    window.alert(i18next.t("failed_load"));
  }
}

/**
 * function for managing the saving of a set progress as a json, including the automatic file download
 */
export function saveasfile() {
  try {
    if (currentSet === "") {
      window.alert(i18next.t("choose_set"));
      return;
    }
    const cards = getdata();
    const jsonString = JSON.stringify(cards, null, 2);
    const blob = new Blob(
      [jsonString],
      {
        type: "application/json",
      },
    );
    const url = URL.createObjectURL(blob);
    const output = document.createElement("a");
    output.href = url;
    const filename = currentSet.substring(currentSet.lastIndexOf("/") + 1, currentSet.lastIndexOf("."));
    output.download = filename + "fromCardGamesCollectedCards.json";
    document.body.appendChild(output);
    output.click();
    document.body.removeChild(output);
    URL.revokeObjectURL(url);
  }
  catch (error) {
    console.error(error);
    window.alert("failed to save the collection data as a file for later use");
  }
}

/**
 * Exports missing or obtained cards as a Cardmarket-style decklist.
 *
 * Format:
 * Amount    Card Name    Expansion    Version
 *
 * Missing cards are exported with an amount of 1.
 * Obtained cards are exported with their actual collected amount.
 */
export function downloadCardmarketDecklist(type)
{
    try
    {
        const rows = document.querySelectorAll("#mtgcardlist tbody tr");
        const decklist = [];

        // Header
        decklist.push("Amount\tCard Name\tExpansion\tVersion");

        rows.forEach(row =>
        {
            const cells = row.querySelectorAll("td");

            const cardNumber = cells[0].textContent.trim();
            const cardName = cells[1].textContent.trim();
            const ownedAmount = parseInt(cells[2].textContent.trim(), 10);
            const setName = cells[4].textContent.trim();
            let exportAmount = 0;

            if(type === "missing")
            {
                if(ownedAmount === 0)
                {
                    exportAmount = 1;
                }
            }
            else if(type === "obtained")
            {
                if(ownedAmount > 0)
                {
                    exportAmount = ownedAmount;
                }
            }

            if(exportAmount > 0)
            {
                const sourceCard = window.currentCardDataByNumber?.[
                    String(cardNumber).replace(/\s+/g, " ").trim()
                ];

                // Version is optional. It can be stored as "version"
                // or "versionname" in the original set JSON.
                const version = sourceCard?.version
                    || sourceCard?.versionname
                    || "";

                decklist.push(
                    [
                        exportAmount,
                        cardName,
                        version,
                        setName,
                    ].join("\t")
                );
            }
        });

        if(decklist.length === 1)
        {
            window.alert("There are no cards to export.");
            return;
        }

        const content = decklist.join("\n");

        const blob = new Blob(
            [content],
            { type: "text/plain;charset=utf-8" }
        );

        const url = URL.createObjectURL(blob);
        const output = document.createElement("a");

        const selectedSet = document.getElementById("setsselection").value;
        const setName = selectedSet.substring(
            10,
            selectedSet.length - 5
        );

        output.href = url;

        output.download = type === "missing"
            ? setName + "_Missing_Cards.txt"
            : setName + "_Obtained_Cards.txt";

        document.body.appendChild(output);
        output.click();
        document.body.removeChild(output);

        URL.revokeObjectURL(url);
    }
    catch(error)
    {
        console.error("Failed to export Cardmarket decklist:", error);
        window.alert("Failed to export the Cardmarket decklist.");
    }
}

/**
 * function for loading a set from a file(may be provided file or default) and filling the HTML table with the retrieved data.
 * see sub-comments for more detail
 */
export async function getasfile() {
  try {
    //checks if a set is selected
    if (currentSet === "") {
      console.log("No set selected.");
      return;
    }
    const elementtemp = document.getElementById("getbutton");
    const numinfile = new Map();
    /**
     * if true loads the provided file inside the userInputElement
     */
    if (elementtemp && elementtemp.files && elementtemp.files.length > 0) {
      try {
        const fileglobal = elementtemp.files[0];
        const text = await fileglobal.text();
        const data = JSON.parse(text);
        if (Array.isArray(data)) {
          data.forEach((card) => {
            if (!card) {
              return;
            }
            const nummer =
              String(card.nummer ?? "")
                .replace(/\s+/g, " ")
                .trim();
            const anzahl =
              Number.parseInt(
                String(card.anzahl ?? "0").trim(),
                10,
              );
            numinfile.set(
              nummer,
              Number.isFinite(anzahl)
                ? anzahl
                : 0,
            );
          });
        }
      } catch (error) {
        console.log("No valid collection file selected." + error);
      }
    }
    const response = await fetch(currentSet);
    //check if the response is valid
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }
    const daten = await response.json();
    //check if the json file is valid(is an array)
    if (!Array.isArray(daten)) {
      throw new Error("Set JSON is not an array.");
    }
    // Store the original card data for the Cardmarket decklist export.
    // This preserves optional version information from the set JSON.
    window.currentCardDataByNumber = Object.fromEntries(
        daten.map(card => [
            String(card.nummer ?? "").replace(/\s+/g, " ").trim(),
            card
        ])
    );
    const table = document.getElementById("mtgcardlist");
    if (!table) {
      throw new Error('Element "#mtgcardlist" was not found.');
    }
    const kartentabelle = table.querySelector("tbody");
    if (!kartentabelle) {
      throw new Error('Element "#mtgcardlist tbody" was not found.');
    }
    /**
     * loads the cards from the json data(of the internal file) inside the table
     */
    kartentabelle.innerHTML = "";
    daten.forEach((card) => {
      if (!card) {
        return;
      }
      const cardid = String(card.nummer ?? "").replace(/\s+/g, " ").trim();
      const cardname = String(card.name ?? "").replace(/\s+/g, " ").trim();
      const setcode = String(card.setcode ?? "").replace(/\s+/g, " ").trim();
      const setname = String(card.setname ?? "").replace(/\s+/g, " ").trim();
      const bildlink = String(card.bildlink ?? "").trim();
      let cardan = Number.parseInt(String(card.anzahl ?? "0").trim(), 10,);
      //checks if the provided card amount of the data is a valid number
      if (!Number.isFinite(cardan)) {
        cardan = 0;
      }
      //if the current card to be inserted is included in the external json data, then it loads that amount instead
      if (numinfile.has(cardid)) {
        cardan = numinfile.get(cardid);
      }
      //logic for setting(inserting) the table row, including the acquired data
      const tabellezeile =
        document.createElement("tr");

      tabellezeile.id =
        `karte${cardid}`;

      tabellezeile.innerHTML = `
        <td id="mtgtablecell">
          ${escapeHtml(cardid)}
        </td>

        <td id="mtgtablecell">
          ${escapeHtml(cardname)}
        </td>

        <td id="mtgtablecell">
          ${cardan}
        </td>

        <td id="mtgtablecell">
          ${escapeHtml(setcode)}
        </td>
        <td id="hiddenmtgtablecell">
          ${escapeHtml(setname)}
        </td>

        <td id="mtgtablecell">
          <button onclick="addcard(parentElement.parentElement)">
            +
          </button>
        </td>

        <td id="mtgtablecell">
          <button onclick="removecard(parentElement.parentElement)">
            -
          </button>
        </td>

        <td id="mtgtablecell">
          <div class="tooltip">
            &#128065;

            <span class="tooltiptext">
              <img
                src="${escapeAttribute(bildlink)}"
                alt="failed to Load Image"
                id="imagecard"
              >
            </span>
          </div>
        </td>
      `;
      //adds the just created row to the card table
      kartentabelle.appendChild(
        tabellezeile,
      );
    });
    //updates/ retrieves the new selection progress
    getcollectionprogress();

  } catch (error) {
    console.error("Failed to load set:" + error);
    window.alert(i18next.t("failed_load"));
  }
}

/**
 * remove unwanted letters/ parts in a html string
 * @param {*} value string for formatting
 * @returns the formatted string
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * remove unwanted letters/ parts in a attribute string
 * @param {*} value string for formatting
 * @returns the formatted string
 */
function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/'/g, "&#039;");
}
