document.addEventListener("DOMContentLoaded", async () => {
    const patients = await fetchPatients();
    console.log(patients);

    const patientsDiv = document.getElementById("patients");

    patients.forEach(patient => {
        const card = document.createElement("div");
        card.className = "patient-card";

        card.innerHTML = `
            <img src="${patient.profile_picture}" width="50">
            <h3>${patient.name}</h3>
            <p>${patient.gender}, ${patient.age}</p>
        `;

        patientsDiv.appendChild(card);

        card.addEventListener("click", () => {
            showPatient(patient);
        });
    });

    function showPatient(patient) {
        document.getElementById("patientName").textContent = patient.name;
        document.getElementById("patientGender").textContent = patient.gender;
        document.getElementById("patientAge").textContent = patient.age;
        document.getElementById("patientDOB").textContent = patient.date_of_birth;
        document.getElementById("patientPhone").textContent = patient.phone_number;
        document.getElementById("patientInsurance").textContent = patient.insurance_type;
        document.getElementById("patientImage").src = patient.profile_picture;

        const diagnosticList = document.getElementById("diagnosticList");
        diagnosticList.innerHTML = "";

        patient.diagnostic_list.forEach(item => {
            diagnosticList.innerHTML += `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.description}</td>
                    <td>${item.status}</td>
                </tr>
            `;
        });

        const labResults = document.getElementById("labResults");
        labResults.innerHTML = "";

        patient.lab_results.forEach(result => {
            labResults.innerHTML += `<li>${result}</li>`;
        });

        const latest = patient.diagnosis_history[0];
        drawChart(patient.diagnosis_history);

        document.getElementById("temperature").textContent =
            latest.temperature.value + "°F";

        document.getElementById("heartRate").textContent =
            latest.heart_rate.value + " bpm";

        document.getElementById("respiratoryRate").textContent =
            latest.respiratory_rate.value + " bpm";
    }
});