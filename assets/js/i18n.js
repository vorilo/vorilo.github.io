// ======================= TAALCONFIGURATIE =======================
"use strict"; // Strikte JavaScript-controle.

const translations = window.VoriloTranslations || {}; // Beschikbare taalbestanden.
const defaultLanguage = "nl"; // Standaardtaal.
const storageKey = "vorilo-language"; // Sleutel voor opgeslagen taalkeuze.
const languageSelect = document.getElementById("language-select"); // Taalkeuzemenu.

// ======================= TAAL VALIDATIE =======================
function isSupported(language) { // Controleert of een taal beschikbaar is.
return Object.prototype.hasOwnProperty.call(translations, language); // Controleer de woordenlijst.
}

// ======================= TAALVOORKEUR =======================
function getInitialLanguage() { // Bepaal de taal bij het openen.
try { // Houd rekening met geblokkeerde browseropslag.
const savedLanguage = localStorage.getItem(storageKey); // Haal eerdere keuze op.
if (isSupported(savedLanguage)) return savedLanguage; // Gebruik een geldige eerdere keuze.
} catch (error) { // Browseropslag is niet beschikbaar.
console.info("Vorilo: language storage unavailable."); // Informatieve melding.
}
const browserLanguage = (navigator.language || defaultLanguage).toLowerCase().split("-")[0]; // Bepaal hoofdtaal.
return isSupported(browserLanguage) ? browserLanguage : defaultLanguage; // Gebruik browsertaal of Nederlands.
}

// ======================= VERTALINGEN TOEPASSEN =======================
function setLanguage(requestedLanguage) { // Wijzig de zichtbare paginataal.
const language = isSupported(requestedLanguage) ? requestedLanguage : defaultLanguage; // Valideer taal.
const dictionary = translations[language] || {}; // Selecteer woordenlijst.
const fallback = translations[defaultLanguage] || {}; // Nederlandse terugvalteksten.

document.querySelectorAll("[data-i18n]").forEach((element) => { // Zoek alle vertaalbare elementen.
const key = element.dataset.i18n; // Lees de vertaalsleutel.
const value = dictionary[key] ?? fallback[key]; // Zoek vertaling of terugvaltekst.
if (typeof value === "string") element.textContent = value; // Vervang uitsluitend tekst.
}); // Einde vertaalronde.

document.documentElement.lang = language; // Stel de HTML-taal in.
const navigation = document.querySelector("nav"); // Zoek hoofdnavigatie.
if (navigation) navigation.setAttribute("aria-label", dictionary.navLabel || fallback.navLabel || "Navigation"); // Vertaal navigatielabel.

if (languageSelect) { // Controleer of taalkeuzemenu aanwezig is.
languageSelect.value = language; // Synchroniseer geselecteerde taal.
languageSelect.setAttribute("aria-label", dictionary.languageLabel || fallback.languageLabel || "Language"); // Vertaal toegankelijkheidslabel.
}

try { // Probeer gebruikersvoorkeur te bewaren.
localStorage.setItem(storageKey, language); // Sla taalkeuze op.
} catch (error) { // Opslag is niet beschikbaar.
console.info("Vorilo: language preference not saved."); // Website blijft functioneren.
}
}

// ======================= INITIALISATIE =======================
if (languageSelect) { // Activeer het taalkeuzemenu.
languageSelect.addEventListener("change", (event) => setLanguage(event.target.value)); // Reageer op taalwisseling.
}
setLanguage(getInitialLanguage()); // Initialiseer de juiste taal.
