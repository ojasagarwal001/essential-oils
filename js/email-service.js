/**
 * India Essential Oils — Client-Side Quotation & Lead Dispatcher
 * Multi-tier serverless quotation service with WhatsApp, Email & Local Vault fallback.
 */

(function(global) {
  var RECIPIENT_EMAIL = "rahul@motherherbs.com";
  var WHATSAPP_PHONE = "919999709249"; // Commercial Sales Desk

  function generateRefId() {
    return "IEO-" + Math.floor(100000 + Math.random() * 900000);
  }

  function saveToLocalVault(entry) {
    try {
      if (typeof localStorage !== "undefined") {
        var existing = JSON.parse(localStorage.getItem("ieo_enquiries_vault") || "[]");
        existing.unshift(entry);
        localStorage.setItem("ieo_enquiries_vault", JSON.stringify(existing));
      }
    } catch (e) {
      console.warn("[Local Vault] Storage error:", e);
    }
  }

  function getLocalVault() {
    try {
      if (typeof localStorage !== "undefined") {
        return JSON.parse(localStorage.getItem("ieo_enquiries_vault") || "[]");
      }
    } catch (e) {
      return [];
    }
    return [];
  }

  function formatWhatsAppText(data, refId) {
    var lines = [
      "*INDIA ESSENTIAL OILS — B2B WHOLESALE RFQ*",
      "Ref: #" + refId,
      "──────────────────────",
      "*Client:* " + (data.name || "N/A"),
      "*Company:* " + (data.company || "N/A"),
      "*Country:* " + (data.country || "International"),
      "*Email:* " + (data.email || "N/A"),
      "*Phone:* " + (data.phone || "N/A"),
      "──────────────────────"
    ];

    if (data.productName) {
      lines.push("*Product:* " + data.productName);
    }
    if (data.quantity) {
      lines.push("*Volume:* " + data.quantity);
    }
    if (data.packaging) {
      lines.push("*Packaging:* " + data.packaging);
    }
    if (data.incoterms) {
      lines.push("*Incoterms:* " + data.incoterms + (data.destinationPort ? " (" + data.destinationPort + ")" : ""));
    }
    if (data.requiredDocs && data.requiredDocs.length) {
      lines.push("*Documents:* " + data.requiredDocs.join(", "));
    }
    if (data.message) {
      lines.push("*Message:* " + data.message);
    }

    lines.push("──────────────────────");
    lines.push("Awaiting commercial proforma quotation and delivery schedule.");

    return encodeURIComponent(lines.join("\n"));
  }

  function formatMailtoUrl(data, refId) {
    var subject = encodeURIComponent("B2B Wholesale Quotation Request #" + refId + " - " + (data.productName || "Botanical Supply"));
    var body = encodeURIComponent(
      "Dear India Essential Oils Commercial Sales Desk,\n\n" +
      "I have submitted the following wholesale inquiry (Ref #" + refId + "):\n\n" +
      "Client Name: " + (data.name || "") + "\n" +
      "Company: " + (data.company || "") + "\n" +
      "Country: " + (data.country || "") + "\n" +
      "Email: " + (data.email || "") + "\n" +
      "Phone: " + (data.phone || "") + "\n" +
      "Product: " + (data.productName || "General Inquiry") + "\n" +
      "Quantity: " + (data.quantity || "Wholesale MOQ") + "\n" +
      "Packaging: " + (data.packaging || "Standard Export Drums") + "\n" +
      "Incoterms / Port: " + (data.incoterms || "") + " " + (data.destinationPort || "") + "\n" +
      "Required Documents: " + (data.requiredDocs ? data.requiredDocs.join(", ") : "CoA, MSDS") + "\n\n" +
      "Notes / Message:\n" + (data.message || "") + "\n\n" +
      "Please provide formal proforma pricing, batch CoA, and lead time.\n\n" +
      "Best regards,\n" + (data.name || "")
    );

    return "mailto:" + RECIPIENT_EMAIL + "?subject=" + subject + "&body=" + body;
  }

  async function submitEnquiry(payload) {
    var refId = generateRefId();
    var timestamp = new Date().toISOString();

    var entry = {
      id: refId,
      name: payload.name,
      email: payload.email,
      phone: payload.phone || null,
      company: payload.company || null,
      country: payload.country || null,
      productName: payload.productName || null,
      quantity: payload.quantity || null,
      packaging: payload.packaging || null,
      incoterms: payload.incoterms || null,
      destinationPort: payload.destinationPort || null,
      requiredDocs: payload.requiredDocs || [],
      message: payload.message || "B2B quote request",
      source: payload.source || "web_portal",
      createdAt: timestamp,
      status: "SAVED"
    };

    // 1. Always save to local browser vault
    saveToLocalVault(entry);

    var whatsappUrl = "https://api.whatsapp.com/send?phone=" + WHATSAPP_PHONE + "&text=" + formatWhatsAppText(payload, refId);
    var mailtoUrl = formatMailtoUrl(payload, refId);

    // Direct WhatsApp and Mailto generation (Zero external cloud form API dependency)
    return {
      success: true,
      refId: refId,
      cloudDispatched: false,
      whatsappUrl: whatsappUrl,
      mailtoUrl: mailtoUrl,
      entry: entry
    };
  }

  global.EmailService = {
    submitEnquiry: submitEnquiry,
    formatWhatsAppText: formatWhatsAppText,
    formatMailtoUrl: formatMailtoUrl,
    getLocalVault: getLocalVault,
    generateRefId: generateRefId
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = global.EmailService;
  }
})(typeof window !== "undefined" ? window : globalThis);

