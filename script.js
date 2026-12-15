
// Create the world map
var map = L.map('map').setView([20, 30], 2);

// Load world map tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// Sea route information
var routes = [

{
    name: "Trans-Pacific Sea Route",
    start: "Shanghai, China",
    destination: "Los Angeles, USA",
    ocean: "Pacific Ocean",
    waterways: "Pacific Ocean shipping lanes",
    importance: "Connects Asian manufacturing centres with North American markets.",
    goods: "Electronics, machinery, clothes and vehicles.",
    coordinates: [
        [31.23, 121.47],
        [35, 150],
        [40, 170],
        [38, -170],
        [34, -145],
        [33.74, -118.24]
    ]
},

{
    name: "Europe–Asia Sea Route",
    start: "Singapore",
    destination: "Rotterdam, Netherlands",
    ocean: "Indian Ocean, Red Sea and Mediterranean Sea",
    waterways: "Strait of Malacca, Suez Canal",
    importance: "Connects Asian and European international trade.",
    goods: "Textiles, electronics, machinery and containers.",
    coordinates: [
        [1.29, 103.85],
        [5, 95],
        [10, 80],
        [13, 55],
        [12, 43],
        [15, 40],
        [25, 35],
        [31.25, 32.35],
        [34, 25],
        [36, 15],
        [40, 0],
        [51.92, 4.48]
    ]
},

{
    name: "North Atlantic Sea Route",
    start: "New York, USA",
    destination: "London, United Kingdom",
    ocean: "Atlantic Ocean",
    waterways: "North Atlantic shipping lanes",
    importance: "Connects major North American and European economies.",
    goods: "Machinery, vehicles, food products and chemicals.",
    coordinates: [
        [40.71, -74.00],
        [45, -55],
        [48, -35],
        [50, -20],
        [51.5, -0.12]
    ]
},

{
    name: "Indian Ocean Sea Route",
    start: "Mumbai, India",
    destination: "Mombasa, Kenya",
    ocean: "Arabian Sea and Indian Ocean",
    waterways: "Arabian Sea and East African shipping lanes",
    importance: "Supports trade between South Asia and East Africa.",
    goods: "Petroleum, food, textiles and manufactured products.",
    coordinates: [
        [18.94, 72.83],
        [12, 65],
        [5, 58],
        [-5, 50],
        [-4.04, 39.67]
    ]
},

{
    name: "Cape of Good Hope Route",
    start: "Singapore",
    destination: "Rotterdam, Netherlands",
    ocean: "Indian Ocean and South Atlantic Ocean",
    waterways: "Cape of Good Hope",
    importance: "An alternative route between Asia and Europe when the Suez route is disrupted.",
    goods: "Oil, containers, machinery and manufactured goods.",
    coordinates: [
        [1.29, 103.85],
        [-10, 80],
        [-25, 55],
        [-35, 25],
        [-34.36, 18.47],
        [-20, 0],
        [0, -10],
        [25, -20],
        [40, -10],
        [51.92, 4.48]
    ]
},

{
    name: "Panama Canal Sea Route",
    start: "New York, USA",
    destination: "Shanghai, China",
    ocean: "Atlantic and Pacific Oceans",
    waterways: "Panama Canal",
    importance: "Provides a shorter connection between Atlantic and Pacific trade networks.",
    goods: "Grain, energy products, containers and machinery.",
    coordinates: [
        [40.71, -74],
        [30, -80],
        [20, -85],
        [9.08, -79.68],
        [5, -90],
        [0, -110],
        [10, -140],
        [25, -160],
        [31.23, 121.47]
    ]
}

];


// Function to display route details
function showRoute(route) {

    document.getElementById("routeName").innerText = route.name;

    document.getElementById("description").innerText =
        "Explore this important international maritime route.";

    document.getElementById("start").innerText = route.start;

    document.getElementById("destination").innerText =
        route.destination;

    document.getElementById("ocean").innerText = route.ocean;

    document.getElementById("waterways").innerText =
        route.waterways;

    document.getElementById("importance").innerText =
        route.importance;

    document.getElementById("goods").innerText = route.goods;
}


// Draw routes on the map
routes.forEach(function(route) {

    var line = L.polyline(route.coordinates, {
        color: "red",
        weight: 4,
        opacity: 0.8
    }).addTo(map);

    // Click the route
    line.on("click", function() {

        showRoute(route);

        // Zoom to selected route
        map.fitBounds(line.getBounds(), {
            padding: [30, 30]
        });

        // Highlight selected route
        document.querySelectorAll(".leaflet-interactive")
            .forEach(function(item) {
                item.style.strokeWidth = "4";
            });

        line.setStyle({
            color: "blue",
            weight: 7
        });

    });

    // Show route name on hover
    line.bindTooltip(route.name);

});
