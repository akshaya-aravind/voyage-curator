const destinations = [
  {slug:"munnar",name:"Munnar",region:"Kerala",country:"India",category:"Mountains",description:"Rolling tea gardens, mist-covered hills and quiet mornings in the Western Ghats.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&q=85",tag:"THE HIGHLANDS"},
  {slug:"alleppey",name:"Alleppey",region:"Kerala",country:"India",category:"Backwaters",description:"Drift through palm-lined canals and discover the softer rhythm of Kerala.",image:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1000&q=85",tag:"LIFE ON THE WATER"},
  {slug:"wayanad",name:"Wayanad",region:"Kerala",country:"India",category:"Nature",description:"A green retreat of forest trails, waterfalls and Western Ghats scenery.",image:"https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&q=85",tag:"INTO THE GREEN"},
  {slug:"kochi",name:"Kochi",region:"Kerala",country:"India",category:"Heritage",description:"A coastal city shaped by art, spice routes, old streets and layered cultures.",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Chinese_fishing_nets_at_Fort_Kochi_20230910.jpg",tag:"A CITY OF STORIES"},
  {slug:"jaipur",name:"Jaipur",region:"India",country:"India",category:"Heritage",description:"Rose-coloured streets, grand forts and the enduring romance of Rajasthan.",image:"https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1000&q=85",tag:"ROYAL RAJASTHAN"},
  {slug:"agra",name:"Agra",region:"India",country:"India",category:"Heritage",description:"Explore Mughal architecture and one of the world's most recognised monuments.",image:"https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1000&q=85",tag:"TIMELESS INDIA"},
  {slug:"goa",name:"Goa",region:"India",country:"India",category:"Beaches",description:"Sandy coves, Portuguese-influenced architecture and easy coastal days.",image:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1000&q=85",tag:"THE COASTAL MOOD"},
  {slug:"varanasi",name:"Varanasi",region:"India",country:"India",category:"Culture",description:"An ancient riverside city where rituals, music and everyday life meet.",image:"https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1000&q=85",tag:"RIVER & RITUAL"},
  {slug:"bali",name:"Bali",region:"World",country:"Indonesia",category:"Nature",description:"Rice terraces, temple traditions and tropical landscapes shaped by island life.",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000&q=85",tag:"ISLAND RHYTHMS"},
  {slug:"paris",name:"Paris",region:"World",country:"France",category:"City",description:"Art, architecture and neighbourhood discoveries around every corner.",image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000&q=85",tag:"THE CITY OF LIGHT"},
  {slug:"switzerland",name:"Switzerland",region:"World",country:"Switzerland",category:"Mountains",description:"Alpine villages, clear lakes and dramatic mountain journeys.",image:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1000&q=85",tag:"ALPINE ESCAPES"},
  {slug:"kyoto",name:"Kyoto",region:"World",country:"Japan",category:"Culture",description:"Garden paths, wooden lanes and a rich heritage of Japanese craft and tradition.",image:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1000&q=85",tag:"QUIET DISCOVERIES"}
];

const grid = document.querySelector("#destinationGrid");
const search = document.querySelector("#destinationSearch");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const noResults = document.querySelector("#noResults");
const count = document.querySelector("#resultCount");
let activeRegion = "All";

function createDestinationCard(place) {
  const article = document.createElement("article");
  article.className = "destination-card";
  const link = document.createElement("a");
  link.className = "destination-card-link";
  link.href = `destination.html?place=${encodeURIComponent(place.slug)}`;
  link.setAttribute("aria-label", `Discover ${place.name}`);

  const image = document.createElement("img");
  image.src = place.image;
  image.alt = `${place.name}, ${place.country}`;
  image.loading = "lazy";

  const shade = document.createElement("span");
  shade.className = "card-shade";
  const content = document.createElement("span");
  content.className = "card-content";
  const tag = document.createElement("span");
  tag.className = "card-tag";
  tag.textContent = `${place.region.toUpperCase()} / ${place.tag}`;
  const title = document.createElement("span");
  title.className = "card-title";
  title.textContent = place.name;
  const desc = document.createElement("span");
  desc.className = "card-description";
  desc.textContent = place.description;
  const more = document.createElement("span");
  more.className = "card-more";
  more.textContent = "DISCOVER PLACE ↗";
  content.append(tag, title, desc, more);
  link.append(image, shade, content);
  article.append(link);
  return article;
}

function renderDestinations() {
  if (!grid) return;
  const term = (search?.value || "").trim().toLowerCase();
  const filtered = destinations.filter(place => {
    const regionMatch = activeRegion === "All" || place.region === activeRegion;
    const searchMatch = [place.name, place.region, place.country, place.category, place.description]
      .some(value => value.toLowerCase().includes(term));
    return regionMatch && searchMatch;
  });
  grid.replaceChildren(...filtered.map(createDestinationCard));
  if (noResults) noResults.hidden = filtered.length !== 0;
  if (count) count.textContent = `${filtered.length} ${filtered.length === 1 ? "destination" : "destinations"}`;
}

if (grid) {
  renderDestinations();
  search?.addEventListener("input", renderDestinations);
  filterButtons.forEach(button => button.addEventListener("click", () => {
    activeRegion = button.dataset.region;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderDestinations();
  }));
  document.querySelector("#clearFilters")?.addEventListener("click", () => {
    activeRegion = "All";
    if (search) search.value = "";
    filterButtons.forEach(item => {
      const selected = item.dataset.region === "All";
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderDestinations();
  });
}

const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#primaryNav");
menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.classList.toggle("is-open", open);
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
document.querySelectorAll("[data-experience]").forEach(link => link.addEventListener("click", () => {
  const category = link.dataset.experience;
  if (search) search.value = category;
  activeRegion = "All";
  filterButtons.forEach(item => {
    const selected = item.dataset.region === "All";
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  renderDestinations();
}));
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search?.focus();
    document.querySelector("#destinations")?.scrollIntoView({behavior:"smooth"});
  }
});
