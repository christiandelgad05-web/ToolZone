
function protegerPagina(){const publicas=['index.html','login.html','registro.html','verificacion.html'];const actual=location.pathname.split('/').pop()||'index.html';if(!publicas.includes(actual)&&!sessionStorage.getItem('token')){window.location.href='login.html';}}
function pintarUsuario(){const nombre=sessionStorage.getItem('nombre')||'Usuario';const email=sessionStorage.getItem('email')||'';document.querySelectorAll('#nombreUsuario').forEach(e=>e.textContent=nombre);document.querySelectorAll('#correoUsuario').forEach(e=>e.textContent=email);}
function cerrarSesion(){sessionStorage.clear();window.location.href='login.html';}
protegerPagina();pintarUsuario();const btnCerrarSesion=document.getElementById('btnCerrarSesion');if(btnCerrarSesion){btnCerrarSesion.addEventListener('click',cerrarSesion);}
