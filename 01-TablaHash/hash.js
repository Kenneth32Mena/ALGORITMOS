const CountriesCA = {
    NI: "Nicaragua",
    PA: "Panama",
    CR: "Costa Rica"
}
// Añadir Pais 
CountriesCA["SV"] = "El Salvador";

// MostrarPaises

for (let key in CountriesCA) {
  console.log(key, CountriesCA[key]); 
}
//buscar pais
console.log(CountriesCA.NI)

delete CountriesCA.CR;
console.log(CountriesCA);
