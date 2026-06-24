/**
 * Test: POST /api/auth/login
 */
//  testUtils.createTestButton("Test Login Correcto (Pepe y 12345)", async (btn) => {
//     const response = await fetch('/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username: 'pepe', password: '12345' }) // Usamos pepe hardcodeado
//     });
    
//     const data = await response.json();
//     testUtils.log(data);

//     if (response.ok) {
//         testUtils.setSuccess(btn);
//     }
// });

// testUtils.createTestButton("Test Login - Password Incorrecto (Pepe y 123)", async (btn) => {
//     const response = await fetch('/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username: 'pepe', password: '123' }) // Usamos pepe hardcodeado
//     });
    
//     const data = await response.json();
//     testUtils.log(data);

//     if (response.status === 401) {
//         testUtils.setSuccess(btn);
//     }
// });

// testUtils.createTestButton("Test Login - Usuario Incorrecto (Juan y 12345)", async (btn) => {
//     const response = await fetch('/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username: 'juan', password: '12345' })
//     });
    
//     const data = await response.json();
//     testUtils.log(data);

//     if (response.status === 401) {
//         testUtils.setSuccess(btn);
//     }
// });

/**
 * Test: POST /api/auth/register (Duplicado)
 */
testUtils.createTestButton("Test Registro - Evitar Duplicados (pepe)", async (btn) => {
    // pepe ya existe en la base de datos gracias a init.sql
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: 'Password123' })
    });
    
    const data = await response.json();
    testUtils.log(data);

    // Esperamos un código 409 (Conflict) por usuario duplicado y el mensaje correcto
    if (response.status === 409 && data.message === "El nombre de usuario ya está en uso.") {
        testUtils.setSuccess(btn);
    }
});

/**
 * NUEVO TEST DE ESTUDIO: Registro - Sanitización y Longitud de Contraseña (HTTP 400 Bad Request)
 * Este test intenta registrar un usuario enviando una contraseña demasiado corta (menor a 6 caracteres).
 * Esperamos que el backend rechace la petición con un código HTTP 400 (Bad Request)
 * y devuelva el mensaje específico "La contraseña es demasiado corta" antes de realizar el hashing de bcrypt.
 */
testUtils.createTestButton("Test Registro - Contraseña Corta (123)", async (btn) => {
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Enviamos una contraseña corta ("123", longitud 3) para disparar la validación del servidor
        body: JSON.stringify({ username: 'test_usuario_corto', password: '123' })
    });
    
    const data = await response.json();
    testUtils.log(data); // Imprime el resultado en la consola simulada

    // Comprobamos que el servidor responda con HTTP 400 y el mensaje de error esperado
    if (response.status === 400 && data.message === "La contraseña es demasiado corta") {
        testUtils.setSuccess(btn); // Cambia el color del botón a verde indicando éxito del test
    }
});