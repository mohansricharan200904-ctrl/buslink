/* =========================================
   BUSLINK FRONTEND PROTOTYPE
   ========================================= */


/* ROLE */

const role =
    localStorage.getItem("buslinkRole") ||
    "institution";

const roleName =
    document.getElementById("roleName");

const roleNames = {

    institution: "Institution Admin",

    operator: "Local Travel Operator",

    driver: "Driver",

    parent: "Parent / Student",

    passenger: "Passenger"

};

roleName.textContent =
    roleNames[role] || "BusLink User";


/* =========================================
   PAGE NAVIGATION
   ========================================= */

function showPage(pageId, button = null) {

    document.querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active");
        });

    const page =
        document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }


    document.querySelectorAll(".nav-item")
        .forEach(item => {
            item.classList.remove("active");
        });


    if (button) {
        button.classList.add("active");
    }


    const titles = {

        overview: [
            "OVERVIEW",
            "Transport Dashboard"
        ],

        tracking: [
            "LIVE TRACKING",
            "Live Bus Tracking"
        ],

        buses: [
            "FLEET",
            "My Buses"
        ],

        gate: [
            "GATE",
            "Smart Gate Scanner"
        ],

        travel: [
            "MARKETPLACE",
            "Travel Marketplace"
        ]

    };


    document.getElementById(
        "pageLabel"
    ).textContent = titles[pageId][0];


    document.getElementById(
        "pageTitle"
    ).textContent = titles[pageId][1];

}


/* =========================================
   LOGOUT
   ========================================= */

function logout() {

    localStorage.removeItem("buslinkRole");
    localStorage.removeItem("buslinkUser");

    window.location.href = "index.html";

}


/* =========================================
   REFRESH
   ========================================= */

function simulateRefresh() {

    const button =
        event.target;

    const original =
        button.textContent;

    button.textContent =
        "Refreshing...";

    setTimeout(() => {

        button.textContent =
            "Updated ✓";

        setTimeout(() => {
            button.textContent =
                original;
        }, 1200);

    }, 700);

}


/* =========================================
   LIVE BUS MOVEMENT
   ========================================= */

let busPosition = 42;

function moveBus() {

    busPosition += 8;

    if (busPosition > 80) {
        busPosition = 20;
    }


    document.getElementById(
        "movingBus"
    ).style.left =
        busPosition + "%";


    const speed =
        document.getElementById("speed");

    speed.textContent =
        Math.floor(
            28 + Math.random() * 12
        );

}


/* =========================================
   ADD BUS
   ========================================= */

function addBus() {

    const busNumber =
        prompt(
            "Enter bus number:",
            "BUS 115"
        );

    if (!busNumber) {
        return;
    }


    const registration =
        prompt(
            "Enter registration number:",
            "TS09AB115"
        );

    if (!registration) {
        return;
    }


    const table =
        document.getElementById("busTable");


    const row =
        document.createElement("tr");


    row.innerHTML = `

        <td>
            <strong>${busNumber}</strong>
        </td>

        <td>
            ${registration}
        </td>

        <td>
            New Driver
        </td>

        <td>
            Unassigned
        </td>

        <td>
            <span class="badge green">
                Active
            </span>
        </td>

    `;


    table.appendChild(row);


    alert(
        `${busNumber} registered successfully.`
    );

}


/* =========================================
   QR / BARCODE SCAN
   ========================================= */

function scanBus() {

    const busNumber =
        prompt(
            "Prototype Scanner\n\nEnter Bus ID:",
            "BUS 102"
        );

    if (!busNumber) {
        return;
    }


    const now =
        new Date();


    const time =
        now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });


    const history =
        document.getElementById(
            "gateHistory"
        );


    const item =
        document.createElement("div");


    item.className =
        "history-item";


    item.innerHTML = `

        <strong>
            ${busNumber}
        </strong>

        <span>
            ENTRY • ${time}
        </span>

    `;


    history.prepend(item);


    const count =
        document.getElementById(
            "gateCount"
        );


    count.textContent =
        Number(count.textContent) + 1;


    alert(
        `✓ ${busNumber}\n\nENTRY RECORDED\n\nGate: Main Gate\nTime: ${time}`
    );

}


/* =========================================
   SEARCH BUSES
   ========================================= */

function searchBuses() {

    const from =
        document.getElementById(
            "fromCity"
        ).value;

    const to =
        document.getElementById(
            "toCity"
        ).value;


    if (!from || !to) {

        alert(
            "Please enter source and destination."
        );

        return;
    }


    const results =
        document.getElementById(
            "searchResults"
        );


    results.innerHTML = `

        <div class="travel-result">

            <div class="travel-company">

                <strong>
                    Sri Sai Travels
                </strong>

                <span>
                    Local Operator • Live Tracking
                </span>

            </div>


            <div class="travel-info">

                <strong>
                    10:30 PM
                </strong>

                <small>
                    ${from}
                </small>

            </div>


            <div class="travel-info">

                <strong>
                    05:30 AM
                </strong>

                <small>
                    ${to}
                </small>

            </div>


            <div class="travel-price">

                <strong>
                    ₹650
                </strong>

            </div>


            <button
                class="primary-btn"
                onclick="bookBus('Sri Sai Travels')">

                Select

            </button>

        </div>


        <div class="travel-result">

            <div class="travel-company">

                <strong>
                    Metro Express
                </strong>

                <span>
                    Local Operator • 28 seats
                </span>

            </div>


            <div class="travel-info">

                <strong>
                    11:15 PM
                </strong>

                <small>
                    ${from}
                </small>

            </div>


            <div class="travel-info">

                <strong>
                    06:00 AM
                </strong>

                <small>
                    ${to}
                </small>

            </div>


            <div class="travel-price">

                <strong>
                    ₹720
                </strong>

            </div>


            <button
                class="primary-btn"
                onclick="bookBus('Metro Express')">

                Select

            </button>

        </div>

    `;

}


/* =========================================
   BOOK BUS
   ========================================= */

function bookBus(company) {

    const seat =
        prompt(
            `${company}\n\nChoose seat:\n\nA1 A2 A3 A4\nB1 B2 B3 B4\n\nEnter seat:`,
            "A3"
        );


    if (!seat) {
        return;
    }


    const bookingId =
        "BL" +
        Math.floor(
            10000 +
            Math.random() * 90000
        );


    alert(

        "✓ BOOKING CONFIRMED\n\n" +

        `Operator: ${company}\n` +

        `Seat: ${seat}\n` +

        `Booking ID: ${bookingId}\n\n` +

        "Your digital ticket is ready."

    );

}