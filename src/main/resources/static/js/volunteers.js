
async function loadVolunteers() {
    try {
        const response = await fetch('/api/volunteers');

        if (!response.ok) {
            throw new Error('Unable to fetch volunteers');
        }

        const volunteers = await response.json();

        const table = document.getElementById('volunteerTable');
        table.innerHTML = '';

        volunteers.forEach(volunteer => {
            const row = document.createElement('tr');

            [
                volunteer.id,
                volunteer.name,
                volunteer.email,
                volunteer.phone,
                volunteer.location
            ].forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value ?? '';
                row.appendChild(cell);
            });

            table.appendChild(row);
        });

    } catch (error) {
        console.error(error);
        alert('Unable to load volunteer details');
    }
}

loadVolunteers();
