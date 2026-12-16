// Contact form popup: collects name, phone and project, then opens a
// pre-filled WhatsApp chat. Needs `$`, `isEnglish` and `projects` from projects.js
// and the language file, so load it after them.

// WhatsApp number that receives the messages, in international format
// without "+", spaces or dashes (e.g. "6281234567890").
const WHATSAPP_NUMBER = "6282247238560";

const contactDialog = $("#contact-dialog");
const contactForm = $("#contact-form");
const projectSelect = $("#contact-project");

// Project choices come from the same list shown in the cards, plus "other".
function fillProjectOptions() {
  const names = projects.map((project) => project.name);
  names.push(isEnglish ? "Other / not sure yet" : "Lainnya / belum yakin");
  for (const name of names) {
    projectSelect.append(new Option(name, name));
  }
}

function buildMessage({ name, phone, project }) {
  return isEnglish
    ? `Hello Andika, I'd like to discuss a project.\n\nName: ${name}\nPhone: ${phone}\nProject: ${project}`
    : `Halo Andika, saya ingin mendiskusikan proyek.\n\nNama: ${name}\nNo. telepon: ${phone}\nProyek: ${project}`;
}

function sendToWhatsApp(event) {
  event.preventDefault();
  if (!WHATSAPP_NUMBER) {
    console.error("WHATSAPP_NUMBER is not set in contact.js");
    return;
  }

  const data = new FormData(contactForm);
  const message = buildMessage({
    name: data.get("name").trim(),
    phone: data.get("phone").trim(),
    project: data.get("project"),
  });

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener",
  );
  contactForm.reset();
  contactDialog.close();
}

fillProjectOptions();
$("#open-contact").addEventListener("click", () => contactDialog.showModal());
contactForm.addEventListener("submit", sendToWhatsApp);
