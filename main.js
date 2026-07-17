const stations = [
{
    name: "Radio Rwanda",
    category: "News",
    stream: "https://listen.rba.co.rw:8008/rr"
},
{
    name: "Kiss FM Rwanda",
    category: "Music",
    stream: "https://kissfm.rw/radio-genre/afrobeat/"
},
{
    name: "Flash FM",
    category: "Entertainment",
    stream: "YOUR_STREAM_URL_HERE"
},
{
    name: "Royal FM",
    category: "Talk Shows",
    stream: "YOUR_STREAM_URL_HERE"
},
{
    name: "BTN Radio",
    category: "Community",
    stream: "YOUR_STREAM_URL_HERE"
},
{
    name: "Radio Maria Rwanda",
    category: "Gospel",
    stream: "YOUR_STREAM_URL_HERE"
},
{
    name: "Energy Radio",
    category: "Music",
    stream: "YOUR_STREAM_URL_HERE"
},
{
    name: "Authentic Radio",
    category: "Christian",
    stream: "YOUR_STREAM_URL_HERE"
},
{
    name: "Isango Star",
    category: "News & Entertainment",
    stream: "YOUR_STREAM_URL_HERE"
},
{
    name: "Huguka Radio",
    category: "Education",
    stream: "YOUR_STREAM_URL_HERE"
}
];

const container = document.getElementById("stations");
const player = document.getElementById("audioPlayer");
const currentName = document.getElementById("currentName");
const currentCategory = document.getElementById("currentCategory");
const search = document.getElementById("search");
const themeBtn = document.getElementById("themeBtn");

function displayStations(list){

    container.innerHTML = "";

    list.forEach(station=>{

        container.innerHTML += `
        <div class="station">

            <i class="fas fa-radio"></i>

            <h3>${station.name}</h3>

            <p>${station.category}</p>

            <button onclick="playStation('${station.stream}','${station.name}','${station.category}')">

                <i class="fas fa-play"></i>
                Play

            </button>

        </div>
        `;

    });

}

displayStations(stations);

function playStation(stream,name,category){

    if(stream === "YOUR_STREAM_URL_HERE"){
        alert("Please add the radio stream URL first.");
        return;
    }

    player.src = stream;

    player.play();

    currentName.innerText = name;

    currentCategory.innerText = category;

}

search.addEventListener("keyup",()=>{

    const value = search.value.toLowerCase();

    const filtered = stations.filter(station=>

        station.name.toLowerCase().includes(value) ||

        station.category.toLowerCase().includes(value)

    );

    displayStations(filtered);

});

themeBtn.onclick = ()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';

        localStorage.setItem("theme","dark");

    }else{

        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';

        localStorage.setItem("theme","light");

    }

};

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML = '<i class="fas fa-sun"></i>';

}