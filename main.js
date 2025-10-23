document.addEventListener('DOMContentLoaded', () => {
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleEnquiry();
    });
  }
});

function handleEnquiry() {
  const fullName = (document.getElementById('fullName') || {}).value?.trim() || '';
  const contactNumber = (document.getElementById('contactNumber') || {}).value?.trim() || '';
  const email = (document.getElementById('email') || {}).value?.trim() || '';
  const category = (document.getElementById('category') || {}).value?.trim() || '';
  const contactMethod = (document.querySelector('input[name="contactMethod"]:checked') || {}).value?.trim() || '';
  const message = (document.getElementById('message') || {}).value?.trim() || '';

  if (!fullName || !contactNumber || !email || !category || !contactMethod || !message) {
    alert('Please fill in all required fields!');
    return;
  }

  if (!/^\d{10}$/.test(contactNumber)) {
    alert('Please enter a 10-digit phone number!');
    return;
  }

  if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
    alert('Please enter a valid email with @gmail.com format!');
    return;
  }

  const win = window.open('', '_blank', 'width=520,height=480');
  const safe = escapeHtml;
  const html = `
  <html><head><title>Submission</title></head><body style="font-family:Arial,Helvetica,sans-serif;padding:18px;color:#111">
    <h2 style="color:${getComputedStyle(document.documentElement).getPropertyValue('--brand') || '#007BFF'}">Congratulations..!!</h2>
    <p><strong>Name:</strong> ${safe(fullName)}</p>
    <p><strong>Contact Number:</strong> ${safe(contactNumber)}</p>
    <p><strong>Email:</strong> ${safe(email)}</p>
    <p><strong>Category of Enquiry:</strong> ${safe(category)}</p>
    <p><strong>Preferred Contact Method:</strong> ${safe(contactMethod)}</p>
    <p><strong>Message:</strong> ${safe(message)}</p>
  </body></html>`;
  win.document.write(html);
  win.document.close();
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}