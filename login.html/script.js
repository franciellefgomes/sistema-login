function mostrarSenha(id, el) {
    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";

        // olho fechado
        el.innerHTML = `
            <svg class="olho" viewBox="0 0 24 24">
                <path fill="#00ff55" d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zm17 0a7 7 0 0 0-12 0 7 7 0 0 0 12 0z"/>
                <line x1="4" y1="4" x2="20" y2="20" stroke="#00ff55" stroke-width="2"/>
            </svg>
        `;
    } else {
        input.type = "password";

        // olho aberto
        el.innerHTML = `
            <svg class="olho" viewBox="0 0 24 24">
                <path fill="#00ff55" d="M12 4.5C7 4.5 2.7 7.6 1 12c1.7 4.4 6 7.5 11 7.5s9.3-3.1 11-7.5c-1.7-4.4-6-7.5-11-7.5zM12 17c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z"/>
            </svg>
        `;
    }
}
