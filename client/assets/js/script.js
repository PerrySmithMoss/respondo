const serverDomain = "https://respondo.onrender.com";
const endpoint = "/api/conversation/generateEmailResponse";
const form = document.getElementById("generateEmailForm");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const output = document.getElementById("output");
const generatedResponse = document.getElementById("generatedEmailResponse");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const formDataSerealized = Object.fromEntries(formData);

  generateBtn.disabled = true;
  generateBtn.classList.add("loading")
  loadingIndicator.style.display = "block";
  
  const res = await getEmailResponse(formDataSerealized);

  generateBtn.disabled = false;
  generateBtn.classList.remove("loading")
  loadingIndicator.style.display = "none";

  generatedResponse.innerHTML = res;
  output.style.display = "block";
});

async function getEmailResponse(formData) {
  try {
    const response = await fetch(`${serverDomain}${endpoint}`, {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-type": "application/json",
      },
    });
    const json = await response.json();

    const data = json.content;

    return data;
  } catch (e) {
    console.error(e);
  }
}

copyBtn.addEventListener('click', copyText)

function copyText() {
  const text = document.getElementById("generatedEmailResponse");

  navigator.clipboard.writeText(text.textContent);
}
