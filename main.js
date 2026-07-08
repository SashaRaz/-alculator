function update() {
    let sum = +document.querySelector('.sum').value;
    let age = +document.querySelector('.age').value;
    let result = sum + sum * 0.12 * age;
    document.querySelector('.balance').textContent = result;
}
update();

document.querySelector('.sum').addEventListener('input', update)
document.querySelector('.age').addEventListener('input', update)