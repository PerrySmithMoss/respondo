const serverDomain = "https://api.openai.com";
const endpoint = "/v1/chat/completions";
const apiKey = "{YOUR_API_KEY}";

const form = document.getElementById("generateEmailForm");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const output = document.getElementById("output");
const generatedResponse = document.getElementById("generatedEmailResponse");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const formDataSerealized = Object.fromEntries(formData);
  const text = formDataSerealized.emailInput;

  generateBtn.disabled = true;
  generateBtn.classList.add("loading");
  loadingIndicator.style.display = "block";

  const res = await getEmailResponse(text);

  generateBtn.disabled = false;
  generateBtn.classList.remove("loading");
  loadingIndicator.style.display = "none";

  generatedResponse.innerHTML = res;
  output.style.display = "block";
});

async function getEmailResponse(text) {
  try {
    const data = {
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: `Can you help me respond to the following email? ${text}`,
        },
      ],
    };

    const response = await fetch(`${serverDomain}${endpoint}`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
    });
    const json = await response.json();

    const reply = json.choices[0].message.content;

    return reply;
  } catch (e) {
    console.error(e);
  }
}

copyBtn.addEventListener('click', copyText)

function copyText() {
  const text = document.getElementById("generatedEmailResponse");

  navigator.clipboard.writeText(text.textContent);
}
