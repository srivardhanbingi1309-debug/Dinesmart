let donors = [
    { name: "Ravi", group: "A+", phone: "9876543210" },
    { name: "Priya", group: "O-", phone: "9123456780" }
];

function displayDonors() {
    let table = document.getElementById("donorTable");
    table.innerHTML = "";

    donors.forEach(donor => {
        let row = `<tr>
                    <td>${donor.name}</td>
                    <td>${donor.group}</td>
                    <td>${donor.phone}</td>
                   </tr>`;
        table.innerHTML += row;
    });
}

function addDonor() {
    let name = document.getElementById("name").value;
    let group = document.getElementById("bloodGroup").value;
    let phone = document.getElementById("phone").value;

    if (name === "" || group === "" || phone === "") {
        alert("Please fill all fields");
        return;
    }

    donors.push({ name: name, group: group.toUpperCase(), phone: phone });
    displayDonors();

    document.getElementById("name").value = "";
    document.getElementById("bloodGroup").value = "";
    document.getElementById("phone").value = "";
}

function searchBlood() {
    let searchValue = document.getElementById("searchGroup").value.toUpperCase();
    let result = donors.filter(donor => donor.group === searchValue);

    if (result.length > 0) {
        document.getElementById("searchResult").innerText =
            `Available Donors: ${result.length}`;
    } else {
        document.getElementById("searchResult").innerText =
            "No donors available for this blood group";
    }
}

displayDonors();