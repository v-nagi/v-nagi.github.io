const format = document.querySelector("#format");
const keyword = document.querySelector("#keyword");
const output = document.querySelector("#output");
const copy = document.querySelector("#copy");

const templates = {
  use: text => `Teach me how to use ${text}.`,
  how: text => `Teach me how to ${text}.`,
  meaning: text => `What does ${text} mean?`,
  explain: text => `Explain ${text}.`,
  example: text => `Give me an example of ${text}.`,
  difference: text => `What is the difference between ${text}?`
};

function generate() {
  const text = keyword.value.trim();
  output.value = text
    ? templates[format.value](text)
    : "";
}

format.addEventListener("change", generate);
keyword.addEventListener("input", generate);

copy.addEventListener("click", async () => {
  if (!output.value) return;

  try {
    await navigator.clipboard.writeText(output.value);
    copy.textContent = "Copied!";
  } catch {
    output.select();
    copy.textContent = "Press Ctrl+C";
  }

  setTimeout(() => {
    copy.textContent = "Copy to clipboard";
  }, 1000);
});
