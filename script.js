const c = 2.9978e8;

function calculateRelativisticKineticEnergy () {
    let velocity = parseFloat(document.getElementById("input-velocity").value);
    let mass = parseFloat(document.getElementById("input-mass").value);
    let answer = (mass * c**2) / Math.sqrt(1/(1-velocity**2/c**2));

    let output = `The relativistic kinetic energy is ${answer}`;
    document.getElementById("result").innerText = output;

}