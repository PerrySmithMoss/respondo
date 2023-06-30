const serverDomain = "http://localhost:5001";
const endpoint = "/api/conversation/generateEmailResponse";
const form = document.getElementById("generateEmailForm");
const output = document.getElementById("generatedEmailResponse");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const formDataSerealized = Object.fromEntries(formData);

  try {
    const response = await fetch(`${serverDomain}${endpoint}`, {
      method: "POST",
      body: JSON.stringify(formDataSerealized),
      headers: {
        "Content-type": "application/json",
      },
    });
    const json = await response.json();

    output.innerHTML = json.content;
  } catch (e) {
    console.error(e);
  }
});
