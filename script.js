function calculateSubtotal(service, sessions) {
    let price;
    switch (service) {
        case "Dental Check-up":
            price = 850;
            break;
        case "Eye Check-up":
            price = 900;
            break;
        case "Physical Exam":
            price = 800;
            break;
        default:
            return "Service not found";
    }
    return price * sessions;
}

function calculateDiscount(total, custType) {
    if (custType === "PWD/Senior") {
        return total * 0.15;
    } else {
        return 0;
    }
}

function printSummary() {
    let name = document.getElementById("fullName").value;
    let id = document.getElementById("idNumber").value;
    let service = document.getElementById("service").value;
    let sessions = parseInt(document.getElementById("sessions").value);
    let custType = document.getElementById("custType").value;

    let subtotal = calculateSubtotal(service, sessions);
    if (typeof subtotal === "string") {
        alert(subtotal);
        return false;
    }
    let discount = calculateDiscount(subtotal, custType);
    let total = subtotal - discount;

    let summary = `
        <h2>Appointment Summary</h2>
        <p>Patient Name: ${name}</p>
        <p>ID Number: ${id}</p>
        <p>Service: ${service}</p>
        <p>Sessions: ${sessions}</p>
        <p>Customer Type: ${custType}</p>
        <p>Subtotal: PHP ${subtotal}</p>
        <p>Discount: PHP ${discount}</p>
        <p>Total: PHP ${total}</p>
    `;
    document.getElementById("summary").innerHTML = summary;
    return false;
}
