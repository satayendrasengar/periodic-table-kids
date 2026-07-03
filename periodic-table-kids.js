const families = {
  alkali: { label: "Alkali metal", color: "#ef767a", note: "shiny, soft, and very reactive" },
  alkaline: { label: "Alkaline earth", color: "#f4a261", note: "reactive metals found in rocks" },
  transition: { label: "Transition metal", color: "#5aa9e6", note: "strong metals used in tools, wires, and buildings" },
  post: { label: "Post-transition", color: "#84a59d", note: "useful metals that are often softer" },
  metalloid: { label: "Metalloid", color: "#b8c45d", note: "part metal and part nonmetal" },
  nonmetal: { label: "Nonmetal", color: "#6ecb9a", note: "often gases or brittle solids" },
  halogen: { label: "Halogen", color: "#f7c948", note: "colorful, reactive nonmetals" },
  noble: { label: "Noble gas", color: "#9b8fe8", note: "calm gases that rarely react" },
  lanthanide: { label: "Lanthanide", color: "#f0a6ca", note: "rare-earth metals used in magnets and screens" },
  actinide: { label: "Actinide", color: "#c08497", note: "heavy metals, many are radioactive" },
  unknown: { label: "Not fully known", color: "#9aa4b2", note: "made in labs and studied one atom at a time" }
};

const elements = [
  ["H","Hydrogen",1,1,1,"nonmetal","gas",1.008,"stars and water","The Sun shines because hydrogen atoms join together."],
  ["He","Helium",2,18,1,"noble","gas",4.0026,"balloons and deep-sea tanks","Helium is lighter than air and does not burn."],
  ["Li","Lithium",3,1,2,"alkali","solid",6.94,"batteries","Lithium helps power phones, laptops, and electric cars."],
  ["Be","Beryllium",4,2,2,"alkaline","solid",9.0122,"aircraft parts","Beryllium is light and strong, but its dust is dangerous."],
  ["B","Boron",5,13,2,"metalloid","solid",10.81,"glass and detergents","Boron helps make heat-safe glass for kitchens and labs."],
  ["C","Carbon",6,14,2,"nonmetal","solid",12.011,"living things","Diamond, graphite, and charcoal are all forms of carbon."],
  ["N","Nitrogen",7,15,2,"nonmetal","gas",14.007,"air and plant food","Most of the air around you is nitrogen."],
  ["O","Oxygen",8,16,2,"nonmetal","gas",15.999,"air and water","Animals breathe oxygen, and water contains oxygen too."],
  ["F","Fluorine",9,17,2,"halogen","gas",18.998,"toothpaste compounds","Fluorine is very reactive and forms fluoride compounds."],
  ["Ne","Neon",10,18,2,"noble","gas",20.180,"bright signs","Neon glows red-orange in electric signs."],
  ["Na","Sodium",11,1,3,"alkali","solid",22.990,"table salt","Sodium metal reacts strongly with water."],
  ["Mg","Magnesium",12,2,3,"alkaline","solid",24.305,"sparks and muscles","Magnesium burns with a bright white light."],
  ["Al","Aluminum",13,13,3,"post","solid",26.982,"cans and foil","Aluminum is light, strong, and easy to recycle."],
  ["Si","Silicon",14,14,3,"metalloid","solid",28.085,"computer chips and sand","Silicon is a key material in computer chips."],
  ["P","Phosphorus",15,15,3,"nonmetal","solid",30.974,"DNA and matches","Phosphorus helps build bones, teeth, and DNA."],
  ["S","Sulfur",16,16,3,"nonmetal","solid",32.06,"eggs and volcanoes","Sulfur can smell like rotten eggs in some compounds."],
  ["Cl","Chlorine",17,17,3,"halogen","gas",35.45,"pool cleaners and salt","Chlorine helps keep swimming pools clean."],
  ["Ar","Argon",18,18,3,"noble","gas",39.948,"light bulbs","Argon protects hot light-bulb wires from reacting."],
  ["K","Potassium",19,1,4,"alkali","solid",39.098,"bananas and cells","Your nerves and muscles need potassium ions."],
  ["Ca","Calcium",20,2,4,"alkaline","solid",40.078,"bones and shells","Calcium helps make bones, teeth, shells, and limestone."],
  ["Sc","Scandium",21,3,4,"transition","solid",44.956,"light metal alloys","Scandium can make aluminum alloys stronger."],
  ["Ti","Titanium",22,4,4,"transition","solid",47.867,"airplanes and implants","Titanium is strong, light, and resists rust."],
  ["V","Vanadium",23,5,4,"transition","solid",50.942,"steel","Vanadium helps make tough steel."],
  ["Cr","Chromium",24,6,4,"transition","solid",51.996,"stainless steel","Chromium gives stainless steel its rust resistance."],
  ["Mn","Manganese",25,7,4,"transition","solid",54.938,"batteries and steel","Manganese is important in steelmaking."],
  ["Fe","Iron",26,8,4,"transition","solid",55.845,"bridges and blood","Iron carries oxygen in your blood."],
  ["Co","Cobalt",27,9,4,"transition","solid",58.933,"magnets and blue glass","Cobalt compounds can make a deep blue color."],
  ["Ni","Nickel",28,10,4,"transition","solid",58.693,"coins and batteries","Nickel helps make rechargeable batteries."],
  ["Cu","Copper",29,11,4,"transition","solid",63.546,"wires and pipes","Copper carries electricity very well."],
  ["Zn","Zinc",30,12,4,"transition","solid",65.38,"galvanized steel","Zinc coatings help protect iron from rust."],
  ["Ga","Gallium",31,13,4,"post","solid",69.723,"electronics","Gallium can melt in a warm hand."],
  ["Ge","Germanium",32,14,4,"metalloid","solid",72.630,"fiber optics","Germanium is useful in some lenses and electronics."],
  ["As","Arsenic",33,15,4,"metalloid","solid",74.922,"semiconductors","Arsenic is poisonous, but useful in tiny controlled amounts."],
  ["Se","Selenium",34,16,4,"nonmetal","solid",78.971,"nutrition and glass","Your body needs a tiny amount of selenium."],
  ["Br","Bromine",35,17,4,"halogen","liquid",79.904,"flame retardants","Bromine is one of only two elements liquid at room temperature."],
  ["Kr","Krypton",36,18,4,"noble","gas",83.798,"flash lamps","Krypton can glow when electricity passes through it."],
  ["Rb","Rubidium",37,1,5,"alkali","solid",85.468,"atomic clocks","Rubidium is so reactive it is stored away from air."],
  ["Sr","Strontium",38,2,5,"alkaline","solid",87.62,"red fireworks","Strontium compounds make fireworks glow red."],
  ["Y","Yttrium",39,3,5,"transition","solid",88.906,"LEDs and lasers","Yttrium helps make bright red colors in screens."],
  ["Zr","Zirconium",40,4,5,"transition","solid",91.224,"nuclear reactors","Zirconium handles heat and corrosion well."],
  ["Nb","Niobium",41,5,5,"transition","solid",92.906,"superconducting magnets","Niobium helps make powerful magnets."],
  ["Mo","Molybdenum",42,6,5,"transition","solid",95.95,"strong steel","Molybdenum helps steel stay strong when hot."],
  ["Tc","Technetium",43,7,5,"transition","solid",98,"medical imaging","Technetium was the first element made artificially."],
  ["Ru","Ruthenium",44,8,5,"transition","solid",101.07,"electronics","Ruthenium can harden platinum and palladium."],
  ["Rh","Rhodium",45,9,5,"transition","solid",102.91,"catalytic converters","Rhodium helps clean car exhaust."],
  ["Pd","Palladium",46,10,5,"transition","solid",106.42,"electronics and catalysts","Palladium can absorb lots of hydrogen."],
  ["Ag","Silver",47,11,5,"transition","solid",107.87,"jewelry and mirrors","Silver is the best electrical conductor."],
  ["Cd","Cadmium",48,12,5,"transition","solid",112.41,"batteries","Cadmium is useful but toxic, so it is handled carefully."],
  ["In","Indium",49,13,5,"post","solid",114.82,"touch screens","Indium helps make transparent conductors for screens."],
  ["Sn","Tin",50,14,5,"post","solid",118.71,"cans and solder","Tin coatings help protect other metals."],
  ["Sb","Antimony",51,15,5,"metalloid","solid",121.76,"flame-resistant materials","Antimony compounds can slow burning."],
  ["Te","Tellurium",52,16,5,"metalloid","solid",127.60,"solar cells","Tellurium is used in some solar panels."],
  ["I","Iodine",53,17,5,"halogen","solid",126.90,"iodized salt","Your thyroid needs iodine to work well."],
  ["Xe","Xenon",54,18,5,"noble","gas",131.29,"bright lamps","Xenon lamps can make very bright flashes."],
  ["Cs","Cesium",55,1,6,"alkali","solid",132.91,"atomic clocks","Cesium clocks help define the second."],
  ["Ba","Barium",56,2,6,"alkaline","solid",137.33,"green fireworks","Barium compounds can make fireworks green."],
  ["La","Lanthanum",57,3,9,"lanthanide","solid",138.91,"camera lenses","Lanthanum can improve special glass."],
  ["Ce","Cerium",58,4,9,"lanthanide","solid",140.12,"polishing powder","Cerium oxide helps polish glass."],
  ["Pr","Praseodymium",59,5,9,"lanthanide","solid",140.91,"magnets","Praseodymium helps make strong magnets."],
  ["Nd","Neodymium",60,6,9,"lanthanide","solid",144.24,"powerful magnets","Neodymium magnets are tiny but very strong."],
  ["Pm","Promethium",61,7,9,"lanthanide","solid",145,"special batteries","Promethium is radioactive and very rare."],
  ["Sm","Samarium",62,8,9,"lanthanide","solid",150.36,"magnets","Samarium magnets can work at high temperatures."],
  ["Eu","Europium",63,9,9,"lanthanide","solid",151.96,"screen colors","Europium helps make red and blue screen colors."],
  ["Gd","Gadolinium",64,10,9,"lanthanide","solid",157.25,"MRI scans","Gadolinium can help doctors see body images more clearly."],
  ["Tb","Terbium",65,11,9,"lanthanide","solid",158.93,"green phosphors","Terbium helps make green light in displays."],
  ["Dy","Dysprosium",66,12,9,"lanthanide","solid",162.50,"magnets","Dysprosium helps magnets keep working when hot."],
  ["Ho","Holmium",67,13,9,"lanthanide","solid",164.93,"lasers","Holmium has special magnetic properties."],
  ["Er","Erbium",68,14,9,"lanthanide","solid",167.26,"fiber optics","Erbium helps boost light signals in fiber cables."],
  ["Tm","Thulium",69,15,9,"lanthanide","solid",168.93,"portable X-rays","Thulium is one of the rarest rare-earth elements."],
  ["Yb","Ytterbium",70,16,9,"lanthanide","solid",173.05,"atomic clocks","Ytterbium is studied for very precise clocks."],
  ["Lu","Lutetium",71,17,9,"lanthanide","solid",174.97,"medical scanners","Lutetium can be used in PET scan crystals."],
  ["Hf","Hafnium",72,4,6,"transition","solid",178.49,"reactor control rods","Hafnium absorbs neutrons well."],
  ["Ta","Tantalum",73,5,6,"transition","solid",180.95,"electronics","Tantalum resists corrosion and stores charge."],
  ["W","Tungsten",74,6,6,"transition","solid",183.84,"lamp filaments and tools","Tungsten has the highest melting point of all elements."],
  ["Re","Rhenium",75,7,6,"transition","solid",186.21,"jet engines","Rhenium helps superalloys survive extreme heat."],
  ["Os","Osmium",76,8,6,"transition","solid",190.23,"hard alloys","Osmium is one of the densest elements."],
  ["Ir","Iridium",77,9,6,"transition","solid",192.22,"spark plugs","Iridium is very hard and corrosion-resistant."],
  ["Pt","Platinum",78,10,6,"transition","solid",195.08,"jewelry and catalysts","Platinum helps speed up chemical reactions."],
  ["Au","Gold",79,11,6,"transition","solid",196.97,"jewelry and electronics","Gold does not tarnish easily."],
  ["Hg","Mercury",80,12,6,"transition","liquid",200.59,"thermometers","Mercury is a metal that is liquid at room temperature."],
  ["Tl","Thallium",81,13,6,"post","solid",204.38,"special electronics","Thallium is toxic and must be handled carefully."],
  ["Pb","Lead",82,14,6,"post","solid",207.2,"radiation shields","Lead is heavy and blocks some radiation, but it is poisonous."],
  ["Bi","Bismuth",83,15,6,"post","solid",208.98,"medicines and alloys","Bismuth crystals can grow in rainbow stair-step shapes."],
  ["Po","Polonium",84,16,6,"post","solid",209,"research","Polonium is rare and highly radioactive."],
  ["At","Astatine",85,17,6,"halogen","solid",210,"research","Astatine is one of the rarest natural elements."],
  ["Rn","Radon",86,18,6,"noble","gas",222,"rocks and soil","Radon is a radioactive gas that can collect in buildings."],
  ["Fr","Francium",87,1,7,"alkali","solid",223,"research","Francium is extremely rare and radioactive."],
  ["Ra","Radium",88,2,7,"alkaline","solid",226,"research history","Radium glows because it is radioactive."],
  ["Ac","Actinium",89,3,10,"actinide","solid",227,"research","Actinium gave the actinide family its name."],
  ["Th","Thorium",90,4,10,"actinide","solid",232.04,"nuclear research","Thorium is weakly radioactive."],
  ["Pa","Protactinium",91,5,10,"actinide","solid",231.04,"research","Protactinium is rare and radioactive."],
  ["U","Uranium",92,6,10,"actinide","solid",238.03,"nuclear fuel","Uranium is the heaviest element found commonly in nature."],
  ["Np","Neptunium",93,7,10,"actinide","solid",237,"research","Neptunium was named after the planet Neptune."],
  ["Pu","Plutonium",94,8,10,"actinide","solid",244,"nuclear technology","Plutonium is radioactive and handled with strict safety."],
  ["Am","Americium",95,9,10,"actinide","solid",243,"smoke detectors","Tiny amounts of americium are used in some smoke detectors."],
  ["Cm","Curium",96,10,10,"actinide","solid",247,"space research","Curium was named for Marie and Pierre Curie."],
  ["Bk","Berkelium",97,11,10,"actinide","solid",247,"research","Berkelium was named after Berkeley, California."],
  ["Cf","Californium",98,12,10,"actinide","solid",251,"neutron sources","Californium can help start nuclear reactors."],
  ["Es","Einsteinium",99,13,10,"actinide","solid",252,"research","Einsteinium was named after Albert Einstein."],
  ["Fm","Fermium",100,14,10,"actinide","solid",257,"research","Fermium was discovered in nuclear test debris."],
  ["Md","Mendelevium",101,15,10,"actinide","solid",258,"research","Mendelevium honors Dmitri Mendeleev."],
  ["No","Nobelium",102,16,10,"actinide","solid",259,"research","Nobelium was named after Alfred Nobel."],
  ["Lr","Lawrencium",103,17,10,"actinide","solid",266,"research","Lawrencium honors Ernest Lawrence."],
  ["Rf","Rutherfordium",104,4,7,"transition","solid",267,"research","Rutherfordium atoms are made in particle accelerators."],
  ["Db","Dubnium",105,5,7,"transition","solid",268,"research","Dubnium is named for Dubna, a science city."],
  ["Sg","Seaborgium",106,6,7,"transition","solid",269,"research","Seaborgium honors chemist Glenn Seaborg."],
  ["Bh","Bohrium",107,7,7,"transition","solid",270,"research","Bohrium honors physicist Niels Bohr."],
  ["Hs","Hassium",108,8,7,"transition","solid",277,"research","Hassium is named after the German state of Hesse."],
  ["Mt","Meitnerium",109,9,7,"unknown","solid",278,"research","Meitnerium honors physicist Lise Meitner."],
  ["Ds","Darmstadtium",110,10,7,"unknown","solid",281,"research","Darmstadtium is named after Darmstadt, Germany."],
  ["Rg","Roentgenium",111,11,7,"unknown","solid",282,"research","Roentgenium honors Wilhelm Rontgen."],
  ["Cn","Copernicium",112,12,7,"transition","liquid",285,"research","Copernicium honors Nicolaus Copernicus."],
  ["Nh","Nihonium",113,13,7,"unknown","solid",286,"research","Nihonium was named for Japan."],
  ["Fl","Flerovium",114,14,7,"unknown","solid",289,"research","Flerovium is made only in tiny amounts."],
  ["Mc","Moscovium",115,15,7,"unknown","solid",290,"research","Moscovium was named for the Moscow region."],
  ["Lv","Livermorium",116,16,7,"unknown","solid",293,"research","Livermorium is named after a national laboratory."],
  ["Ts","Tennessine",117,17,7,"unknown","solid",294,"research","Tennessine was named for Tennessee."],
  ["Og","Oganesson",118,18,7,"unknown","gas",294,"research","Oganesson is one of the newest named elements."]
].map(([symbol, name, number, group, period, family, state, mass, use, fact]) => ({
  symbol, name, number, group, period, family, state, mass, use, fact
}));

const table = document.querySelector("#periodicTable");
const selectedCard = document.querySelector("#selectedCard");
const search = document.querySelector("#search");
const filterBox = document.querySelector("#filters");
const stateBox = document.querySelector("#stateFilters");
const legend = document.querySelector("#legend");

let selected = elements[0];
let familyFilter = "all";
let stateFilter = "all";
let searchText = "";

const shellNames = ["K", "L", "M", "N", "O", "P", "Q"];
const shellCapacities = [2, 8, 18, 32, 32, 18, 8];
const shellDistributions = {
  1:[1],2:[2],3:[2,1],4:[2,2],5:[2,3],6:[2,4],7:[2,5],8:[2,6],9:[2,7],10:[2,8],
  11:[2,8,1],12:[2,8,2],13:[2,8,3],14:[2,8,4],15:[2,8,5],16:[2,8,6],17:[2,8,7],18:[2,8,8],
  19:[2,8,8,1],20:[2,8,8,2],21:[2,8,9,2],22:[2,8,10,2],23:[2,8,11,2],24:[2,8,13,1],25:[2,8,13,2],26:[2,8,14,2],27:[2,8,15,2],28:[2,8,16,2],29:[2,8,18,1],30:[2,8,18,2],
  31:[2,8,18,3],32:[2,8,18,4],33:[2,8,18,5],34:[2,8,18,6],35:[2,8,18,7],36:[2,8,18,8],
  37:[2,8,18,8,1],38:[2,8,18,8,2],39:[2,8,18,9,2],40:[2,8,18,10,2],41:[2,8,18,12,1],42:[2,8,18,13,1],43:[2,8,18,13,2],44:[2,8,18,15,1],45:[2,8,18,16,1],46:[2,8,18,18],47:[2,8,18,18,1],48:[2,8,18,18,2],
  49:[2,8,18,18,3],50:[2,8,18,18,4],51:[2,8,18,18,5],52:[2,8,18,18,6],53:[2,8,18,18,7],54:[2,8,18,18,8],
  55:[2,8,18,18,8,1],56:[2,8,18,18,8,2],57:[2,8,18,18,9,2],58:[2,8,18,19,9,2],59:[2,8,18,21,8,2],60:[2,8,18,22,8,2],61:[2,8,18,23,8,2],62:[2,8,18,24,8,2],63:[2,8,18,25,8,2],64:[2,8,18,25,9,2],65:[2,8,18,27,8,2],66:[2,8,18,28,8,2],67:[2,8,18,29,8,2],68:[2,8,18,30,8,2],69:[2,8,18,31,8,2],70:[2,8,18,32,8,2],71:[2,8,18,32,9,2],
  72:[2,8,18,32,10,2],73:[2,8,18,32,11,2],74:[2,8,18,32,12,2],75:[2,8,18,32,13,2],76:[2,8,18,32,14,2],77:[2,8,18,32,15,2],78:[2,8,18,32,17,1],79:[2,8,18,32,18,1],80:[2,8,18,32,18,2],
  81:[2,8,18,32,18,3],82:[2,8,18,32,18,4],83:[2,8,18,32,18,5],84:[2,8,18,32,18,6],85:[2,8,18,32,18,7],86:[2,8,18,32,18,8],
  87:[2,8,18,32,18,8,1],88:[2,8,18,32,18,8,2],89:[2,8,18,32,18,9,2],90:[2,8,18,32,18,10,2],91:[2,8,18,32,20,9,2],92:[2,8,18,32,21,9,2],93:[2,8,18,32,22,9,2],94:[2,8,18,32,24,8,2],95:[2,8,18,32,25,8,2],96:[2,8,18,32,25,9,2],97:[2,8,18,32,27,8,2],98:[2,8,18,32,28,8,2],99:[2,8,18,32,29,8,2],100:[2,8,18,32,30,8,2],101:[2,8,18,32,31,8,2],102:[2,8,18,32,32,8,2],103:[2,8,18,32,32,9,2],
  104:[2,8,18,32,32,10,2],105:[2,8,18,32,32,11,2],106:[2,8,18,32,32,12,2],107:[2,8,18,32,32,13,2],108:[2,8,18,32,32,14,2],109:[2,8,18,32,32,15,2],110:[2,8,18,32,32,17,1],111:[2,8,18,32,32,18,1],112:[2,8,18,32,32,18,2],
  113:[2,8,18,32,32,18,3],114:[2,8,18,32,32,18,4],115:[2,8,18,32,32,18,5],116:[2,8,18,32,32,18,6],117:[2,8,18,32,32,18,7],118:[2,8,18,32,32,18,8]
};

function cssFamily(element) {
  return element.family;
}

function familyLabel(key) {
  return key === "all" ? "All families" : families[key].label;
}

function stateLabel(key) {
  return key === "all" ? "All states" : key[0].toUpperCase() + key.slice(1);
}

function neutronCount(element) {
  return Math.round(Number(element.mass)) - element.number;
}

function shellRows(element) {
  const distribution = shellDistributions[element.number] || [];
  return distribution.map((count, index) => {
    const width = Math.max(6, (count / shellCapacities[index]) * 100);
    return `
      <div class="shell-row">
        <span class="shell-name">Shell ${shellNames[index]}</span>
        <div class="shell-bar" aria-hidden="true">
          <div class="shell-fill" style="width:${width}%"></div>
        </div>
        <span class="shell-count">${count} e-</span>
      </div>
    `;
  }).join("");
}

function makeButton(text, active, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.className = active ? "active" : "";
  button.addEventListener("click", onClick);
  return button;
}

function renderFilters() {
  filterBox.replaceChildren(
    makeButton("All", familyFilter === "all", () => {
      familyFilter = "all";
      render();
    }),
    ...Object.keys(families).map(key => makeButton(families[key].label, familyFilter === key, () => {
      familyFilter = key;
      render();
    }))
  );

  stateBox.replaceChildren(
    ...["all", "solid", "liquid", "gas"].map(key => makeButton(stateLabel(key), stateFilter === key, () => {
      stateFilter = key;
      render();
    }))
  );
}

function renderLegend() {
  legend.replaceChildren(...Object.entries(families).map(([key, family]) => {
    const item = document.createElement("span");
    item.className = "legend-item";
    item.innerHTML = `<span class="swatch" style="background:${family.color}"></span>${family.label}`;
    return item;
  }));
}

function matches(element) {
  const textMatch = `${element.name} ${element.symbol} ${element.number}`.toLowerCase().includes(searchText);
  const familyMatch = familyFilter === "all" || element.family === familyFilter;
  const stateMatch = stateFilter === "all" || element.state === stateFilter;
  return textMatch && familyMatch && stateMatch;
}

function renderTable() {
  table.replaceChildren(...elements.map((element, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `tile ${cssFamily(element)}${element === selected ? " selected" : ""}${matches(element) ? "" : " dim"}`;
    tile.style.gridColumn = element.group;
    tile.style.gridRow = element.period;
    tile.style.setProperty("--i", index);
    tile.title = `${element.name}, atomic number ${element.number}`;
    tile.innerHTML = `
      <span class="num">${element.number}</span>
      <span class="sym">${element.symbol}</span>
      <span class="name">${element.name}</span>
    `;
    tile.addEventListener("click", () => {
      selected = element;
      render();
    });
    return tile;
  }));
}

function renderSelected() {
  const family = families[selected.family];
  selectedCard.innerHTML = `
    <div class="element-hero ${selected.family}">
      <div class="big-symbol">${selected.symbol}</div>
      <div>
        <h2>${selected.name}</h2>
        <p class="pronounce">Atomic number ${selected.number}</p>
      </div>
      <div class="atom-model" aria-hidden="true">
        <span class="orbit"></span>
        <span class="nucleus"></span>
        <span class="electron"></span>
      </div>
    </div>
    <div class="stats">
      <div class="stat"><span>Symbol</span><strong>${selected.symbol}</strong></div>
      <div class="stat"><span>Atomic mass</span><strong>${selected.mass}</strong></div>
      <div class="stat"><span>Family</span><strong>${family.label}</strong></div>
      <div class="stat"><span>State</span><strong>${stateLabel(selected.state)}</strong></div>
      <div class="stat"><span>Group</span><strong>${selected.group}</strong></div>
      <div class="stat"><span>Period</span><strong>${selected.period > 8 ? selected.period - 2 : selected.period}</strong></div>
    </div>
    <div class="atom-breakdown">
      <h3>Inside the atom</h3>
      <div class="particle-grid">
        <div class="particle"><span>Protons</span><strong>${selected.number}</strong></div>
        <div class="particle"><span>Electrons</span><strong>${selected.number}</strong></div>
        <div class="particle"><span>Neutrons</span><strong>${neutronCount(selected)}</strong></div>
      </div>
      <div class="shells">${shellRows(selected)}</div>
      <p class="shell-note">Shells show the electron distribution for a neutral atom. Neutrons are estimated from rounded atomic mass.</p>
    </div>
    <div class="fact-box">
      <p><strong>What kind?</strong> ${selected.name} is ${family.note}.</p>
      <p><strong>Where seen?</strong> ${selected.use}.</p>
      <p><strong>Quick fact:</strong> ${selected.fact}</p>
    </div>
  `;
}

function render() {
  renderFilters();
  renderTable();
  renderSelected();
}

search.addEventListener("input", event => {
  searchText = event.target.value.trim().toLowerCase();
  const firstMatch = elements.find(matches);
  if (firstMatch) selected = firstMatch;
  render();
});

renderLegend();
render();
