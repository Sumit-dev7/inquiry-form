document.getElementById("inquiryForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const inquiry = document.getElementById("inquiry").value;

  const response = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, inquiry }),
  });

  const result = await response.json();
  document.getElementById("responseMessage").innerText = result.message;
});
