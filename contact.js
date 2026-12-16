// Contact form popup: collects name, phone and project, then opens a
// pre-filled WhatsApp chat. Needs `$` and `isEnglish` from projects.js,
// so load it after that file.

// WhatsApp number that receives the messages, in international format
// without "+", spaces or dashes (e.g. "6281234567890").
const WHATSAPP_NUMBER = "6282247238560";

const contactDialog = $("#contact-dialog");
const contactForm = $("#contact-form");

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
    project: data.get("project").trim(),
  });

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener",
  );
  contactForm.reset();
  contactDialog.close();
}

$("#open-contact").addEventListener("click", () => contactDialog.showModal());
contactForm.addEventListener("submit", sendToWhatsApp);
