import Cookies from 'js-cookie';

export function removeCookie() {
  Cookies.remove('userInfo');
}

export function getUserInfo() {
  return Cookies.getJSON('userInfo') || {};
}
