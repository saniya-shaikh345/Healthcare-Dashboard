const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";

const USERNAME = "coalition";
const PASSWORD = "skills-test";

async function fetchPatients() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                Authorization: "Basic " + btoa(USERNAME + ":" + PASSWORD)
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch patients");
        }

        return await response.json();
    } catch (error) {
        console.error(error);
    }
}