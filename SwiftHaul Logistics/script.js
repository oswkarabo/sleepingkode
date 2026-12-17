// SwiftHaul Logistics interactions
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// The form prepares an email enquiry. It does not store or transmit data.
const quoteForm = document.querySelector("#quoteForm");
const formNote = document.querySelector("#formNote");

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!quoteForm.reportValidity()) return;

    const data = new FormData(quoteForm);
    const subject = encodeURIComponent("SwiftHaul Logistics - Quote Request");
    const body = encodeURIComponent(
      `New quote enquiry\n\n` +
      `Name: ${data.get("name")}\n` +
      `Company: ${data.get("company") || "Not provided"}\n` +
      `Email: ${data.get("email")}\n` +
      `Phone: ${data.get("phone")}\n` +
      `Service: ${data.get("service")}\n` +
      `Collection: ${data.get("from") || "Not provided"}\n` +
      `Destination: ${data.get("to") || "Not provided"}\n\n` +
      `Shipment details:\n${data.get("message") || "Not provided"}`
    );

    if (formNote) {
      formNote.textContent = "Opening your email app. Review the enquiry and send it to complete your request.";
    }

    window.location.href = `mailto:ops@swifthaul.co.za?subject=${subject}&body=${body}`;
  });
}
