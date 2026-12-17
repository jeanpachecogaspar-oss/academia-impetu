// Netlify Identity: cuando alguien acepta la invitación o recupera su contraseña, lo lleva al panel /admin.
if (window.netlifyIdentity) {
  window.netlifyIdentity.on('init', user => {
    if (!user) window.netlifyIdentity.on('login', () => { document.location.href = '/admin/'; });
  });
}
