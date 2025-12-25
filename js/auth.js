
function setCookie(cookiename, cookieval, expdays) {
  const d = new Date();
  d.setTime(d.getTime() + (expdays*24*60*60*1000));
  const expires = "expires=" + d.toUTCString();
  document.cookie = cookiename + "=" + encodeURIComponent(cookieval) + ";" + expires + ";path=/";
}

function allCookiesList() {
  return document.cookie.split(';').reduce((acc, cur) => {
    const [k,v] = cur.split('=');
    if(!k) return acc; acc[k.trim()] = decodeURIComponent((v||'').trim()); return acc;
  }, {});
}

function getCookie(cookiename) {
  const cookies = allCookiesList();
  return cookies[cookiename] || null;
}

function deleteCookie(cookiename, cookieval, expdays) {
  setCookie(cookiename, cookieval || '', -1);
}

function hasCookie(cookiename) {
  const cookies = allCookiesList();
  return Object.prototype.hasOwnProperty.call(cookies, cookiename);
}


function setAuth(email, password) {
  setCookie('auth_email', email, 7);
  setCookie('auth_password', password, 7);
}

function clearAuth() {
  deleteCookie('auth_email');
  deleteCookie('auth_password');
}

function checkAuth() {
  return hasCookie('auth_email') && hasCookie('auth_password');
}

function getAuth() {
  return {email: getCookie('auth_email'), password: getCookie('auth_password')};
}

window.setAuth = setAuth;
window.clearAuth = clearAuth;
window.checkAuth = checkAuth;
window.getAuth = getAuth;