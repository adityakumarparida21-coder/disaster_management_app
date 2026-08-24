// ========================================
// SECTION NAVIGATION
// ========================================

function showSection(sectionId, element = null) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active-section");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }


    // Sidebar active state

    const links = document.querySelectorAll(".sidebar nav a");

    links.forEach(link => {
        link.classList.remove("active");
    });

    if (element) {
        element.classList.add("active");
    }
}


// ========================================
// EMERGENCY SEARCH
// ========================================

function searchEmergency() {

    const input =
        document.getElementById("searchEmergency");

    const filter =
        input.value.toLowerCase();

    const rows =
        document.querySelectorAll(
            "#emergencies tbody tr"
        );

    rows.forEach(row => {

        const text =
            row.innerText.toLowerCase();

        if (text.includes(filter)) {
            row.style.display = "";
        }
        else {
            row.style.display = "none";
        }

    });
}


// ========================================
// SIMULATE NEW SOS
// ========================================

function simulateEmergency() {

    const table =
        document.getElementById("emergencyTable");

    const newRow =
        document.createElement("tr");

    newRow.innerHTML = `
        <td>#DR-1025</td>

        <td>
            <i class="fa-solid fa-water"></i>
            Flood
        </td>

        <td>Bhubaneswar</td>

        <td>5</td>

        <td>
            <span class="priority p1">
                P1
            </span>
        </td>

        <td>
            <span class="status-tag active">
                Active
            </span>
        </td>
    `;

    table.prepend(newRow);

    updateCounters();
}


// ========================================
// UPDATE COUNTERS
// ========================================

function updateCounters() {

    const active =
        document.getElementById("activeCount");

    const critical =
        document.getElementById("criticalCount");

    let activeValue =
        parseInt(active.innerText);

    let criticalValue =
        parseInt(critical.innerText);

    active.innerText =
        activeValue + 1;

    critical.innerText =
        criticalValue + 1;
}


// ========================================
// DEMO SOS SIMULATION
// ========================================

setInterval(() => {

    // We intentionally do not automatically
    // add emergency records.
    //
    // Real emergencies will come from
    // FastAPI WebSocket/API later.

}, 5000);