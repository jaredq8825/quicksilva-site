// Year in footer + quote form that builds a clean mailto: message.
document.getElementById('yr').textContent = new Date().getFullYear();
var form = document.getElementById('quote');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var body = 'Name: ' + f.Name.value + '\nEmail: ' + f.Email.value +
      '\nTests needed: ' + f.Tests.value + '\n\nDetails:\n' + f.Details.value;
    window.location.href = 'mailto:Quicksilva24analytics@gmail.com?subject=' +
      encodeURIComponent('Quote request: ' + f.Tests.value) + '&body=' + encodeURIComponent(body);
  });
}
