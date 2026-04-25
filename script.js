const form = document.getElementById("helpForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameField = document.getElementById("name");
  const anonymous = document.getElementById("anonymous");

  if (anonymous.checked) {
    nameField.value = "Anonymous";
  }

  const location = document.getElementById("location").value;
  const helpType = document.getElementById("helpType").value;
  const urgency = document.getElementById("urgencyValue").value;

  if (!location || !helpType || !urgency) {
    alert("Please fill all required fields!");
    return;
  }

  const params = new URLSearchParams({
    name: nameField.value,
    loc: location,
    type: helpType,
    urgency: urgency
  });

  window.location.href = `status.html?${params.toString()}`;
});

function setUrgency(value, btn) {
  document.getElementById("urgencyValue").value = value;

  document.querySelectorAll(".urgency button")
    .forEach(b => b.classList.remove("active"));

  btn.classList.add("active");
}

function volunteer()
{
  window.location.href = `volunteer.html`;
}