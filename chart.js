let bpChart;

function drawChart(history) {
    const ctx = document.getElementById("bpChart").getContext("2d");

    if (bpChart) {
        bpChart.destroy();
    }

    bpChart = new Chart(ctx, {
        type: "line",
        data: {
            labels: history.map(item => item.month),
            datasets: [
                {
                    label: "Systolic",
                    data: history.map(item => item.blood_pressure.systolic.value),
                    borderColor: "red",
                    fill: false
                },
                {
                    label: "Diastolic",
                    data: history.map(item => item.blood_pressure.diastolic.value),
                    borderColor: "blue",
                    fill: false
                }
            ]
        }
    });
}