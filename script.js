const form = document.getElementById('registrationForm');
const messageEl = document.getElementById('message');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const course = form.course.value;

    if (!name || !email || !phone || !course) {
        showMessage('Por favor completa todos los campos.', 'error');
        return;
    }

    const registration = {
        name,
        email,
        phone,
        course,
        date: new Date().toLocaleString(),
    };

    console.log('Registro enviado:', registration);
    showMessage('Registro exitoso. ¡Gracias por inscribirte!', 'success');
    form.reset();
});

function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;
}
