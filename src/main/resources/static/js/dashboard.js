
async function loadDashboard() {
    try {
        const response = await fetch('/api/dashboard/counts');

        if (!response.ok) {
            throw new Error('Dashboard API failed');
        }

        const data = await response.json();

        document.getElementById('volunteers').innerText =
            data.totalVolunteers;

        document.getElementById('offers').innerText =
            data.totalOffers;

        document.getElementById('needs').innerText =
            data.totalNeeds;

        document.getElementById('delivered').innerText =
            data.deliveredTasks;

    } catch (error) {
        console.error(error);
        alert('Unable to load dashboard data');
    }
}

loadDashboard();

setInterval(loadDashboard, 30000);
