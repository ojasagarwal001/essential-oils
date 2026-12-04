/**
 * India Essential Oils — Interactive AI Botanical & Export Consultant Widget & Floating Actions Dock
 * 100% Client-Side Widget with zero server requirements.
 * Faithful replica of original Next.js architecture (ChatbotWidget.tsx & FloatingActionsDock.tsx).
 */

(function(global) {
  var ALL_LANGUAGES = [
    { code: "en", name: "English", nativeName: "English" },
    { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
    { code: "ar", name: "Arabic", nativeName: "العربية", isRTL: true },
    { code: "es", name: "Spanish", nativeName: "Español" },
    { code: "fr", name: "French", nativeName: "Français" },
    { code: "de", name: "German", nativeName: "Deutsch" },
    { code: "ja", name: "Japanese", nativeName: "日本語" },
    { code: "zh-CN", name: "Chinese (Simplified)", nativeName: "简体中文" },
    { code: "ru", name: "Russian", nativeName: "Русский" },
    { code: "pt", name: "Portuguese", nativeName: "Português" },
    { code: "it", name: "Italian", nativeName: "Italiano" },
    { code: "ko", name: "Korean", nativeName: "한국어" },
    { code: "nl", name: "Dutch", nativeName: "Nederlands" },
    { code: "tr", name: "Turkish", nativeName: "Türkçe" },
    { code: "fa", name: "Persian", nativeName: "فارسی", isRTL: true },
    { code: "bn", name: "Bengali", nativeName: "বাংলা" },
    { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia" },
    { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt" },
    { code: "pl", name: "Polish", nativeName: "Polski" },
    { code: "sv", name: "Swedish", nativeName: "Svenska" },
    { code: "th", name: "Thai", nativeName: "ไทย" },
    { code: "el", name: "Greek", nativeName: "Ελληνικά" },
    { code: "he", name: "Hebrew", nativeName: "עברית", isRTL: true },
    { code: "cs", name: "Czech", nativeName: "Čeština" },
    { code: "da", name: "Danish", nativeName: "Dansk" },
    { code: "fi", name: "Finnish", nativeName: "Suomi" },
    { code: "hu", name: "Hungarian", nativeName: "Magyar" },
    { code: "ro", name: "Romanian", nativeName: "Română" },
    { code: "uk", name: "Ukrainian", nativeName: "Українська" },
    { code: "ms", name: "Malay", nativeName: "Bahasa Melayu" },
    { code: "ur", name: "Urdu", nativeName: "اردو", isRTL: true }
  ];

  var SUGGESTED_CODES = ["en", "hi", "ar", "es", "fr", "de", "ja", "zh-CN", "ru", "pt", "it", "ko"];

  var QUICK_QUESTIONS = [
    { label: "Essential Oils Catalog", query: "What essential oils do you manufacture and supply in bulk?" },
    { label: "What are CO₂ Oils?", query: "What are Supercritical CO2 Extracts and how do they differ from steam distilled oils?" },
    { label: "Carrier & Base Oils", query: "Which cold-pressed carrier oils do you produce for skincare and cosmetics?" },
    { label: "Droppers & Packaging", query: "What packaging sizes, glass finishes, and dropper caps do you offer for private label?" },
    { label: "48-Hour Order Dispatch", query: "What is your order dispatch turnaround and global shipping timeline?" },
    { label: "GC-MS Purity & CoA", query: "How do you guarantee 100% purity and what laboratory testing reports are provided?" },
    { label: "Price & Minimum Order", query: "What is your wholesale Minimum Order Quantity (MOQ) and pricing structure?" },
    { label: "Download 2026 Catalog", query: "How can I download the complete 2026 botanical wholesale catalog?" }
  ];

  var GREETING = {
    id: "greeting",
    sender: "bot",
    text: "Hello! I am your AI Botanical & Wholesale Export Consultant. Ask me about **Essential Oils (86 varieties)**, **Carrier Oils**, **Supercritical CO₂ Extracts**, **Packaging & Droppers**, **48-Hour Order Dispatch**, **GC-MS Purity Reports**, or request **Oil Recommendations** for your formulations.",
    timestamp: "Just now"
  };

  var state = {
    isChatOpen: false,
    isLangOpen: false,
    currentLangCode: "en",
    messages: [GREETING]
  };

  function getStoredLanguage() {
    try {
      var stored = localStorage.getItem("user_selected_language") || sessionStorage.getItem("user_selected_language");
      if (stored) return stored;
      if (typeof window !== "undefined" && window.name && window.name.indexOf("ieo_lang:") === 0) {
        return window.name.replace("ieo_lang:", "").trim() || "en";
      }
      var match = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
      if (match && match[1]) return match[1];
    } catch (e) {}
    return "en";
  }

  function persistLanguageCode(code) {
    try { localStorage.setItem("user_selected_language", code); } catch (e) {}
    try { sessionStorage.setItem("user_selected_language", code); } catch (e) {}
    try { if (typeof window !== "undefined") window.name = "ieo_lang:" + code; } catch (e) {}
    try {
      if (code === "en") {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=/en/en; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      } else {
        document.cookie = "googtrans=/en/" + code + "; path=/;";
      }
    } catch (e) {}
  }

  function getLanguageInfo(code) {
    var target = (code || "en").toLowerCase();
    for (var i = 0; i < ALL_LANGUAGES.length; i++) {
      if (ALL_LANGUAGES[i].code.toLowerCase() === target) {
        return ALL_LANGUAGES[i];
      }
    }
    return ALL_LANGUAGES[0];
  }

  // Returns the language's display name in the currently selected language (for the bold label),
  // while langObj.name is always the English name (for the subtext).
  function getDisplayNameInSelectedLang(langObj, selectedCode) {
    if (!langObj) return "";
    var active = (selectedCode || state.currentLangCode || "en").toLowerCase();
    if (active === "en") return langObj.name;
    try {
      if (typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
        var dn = new Intl.DisplayNames([selectedCode || state.currentLangCode], { type: "language" });
        var lookupCode = langObj.code === "zh-CN" ? "zh-Hans" : langObj.code;
        var localized = dn.of(lookupCode);
        if (localized) {
          return localized.charAt(0).toUpperCase() + localized.slice(1);
        }
      }
    } catch (e) {}
    return langObj.nativeName || langObj.name;
  }

  var translatePollTimer = null;

  function triggerGoogleTranslate(targetCode) {
    if (!targetCode || targetCode === "en") return true;
    var select = document.querySelector(".goog-te-combo") || document.querySelector("#google_translate_element select");
    if (!select || !select.options || select.options.length < 2) return false;

    var hasOption = false;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === targetCode) {
        hasOption = true;
        break;
      }
    }
    if (!hasOption) return false;

    if (select.value !== targetCode) {
      select.value = targetCode;
    }
    select.dispatchEvent(new Event("change", { bubbles: true }));
    try {
      var evt = document.createEvent("HTMLEvents");
      evt.initEvent("change", true, true);
      select.dispatchEvent(evt);
    } catch (e) {}

    return document.documentElement.classList.contains("translated-ltr") ||
           document.documentElement.classList.contains("translated-rtl");
  }

  function ensureLanguageApplied(targetCode) {
    if (translatePollTimer) {
      clearInterval(translatePollTimer);
      translatePollTimer = null;
    }
    if (!targetCode || targetCode === "en") return;
    if (triggerGoogleTranslate(targetCode)) return;

    var attempts = 0;
    translatePollTimer = setInterval(function() {
      attempts++;
      var done = triggerGoogleTranslate(targetCode);
      if (done || attempts > 60) {
        clearInterval(translatePollTimer);
        translatePollTimer = null;
      }
    }, 200);
  }

  function setLanguage(code) {
    var prevLang = state.currentLangCode;
    state.currentLangCode = code || "en";
    var lang = getLanguageInfo(state.currentLangCode);

    persistLanguageCode(state.currentLangCode);

    var labelEl = document.getElementById("language-current-label");
    if (labelEl) labelEl.textContent = getDisplayNameInSelectedLang(lang, state.currentLangCode);

    var tooltipNameEl = document.getElementById("lang-tooltip-name");
    if (tooltipNameEl) tooltipNameEl.textContent = lang.name;

    if (lang.isRTL) {
      document.documentElement.setAttribute("dir", "rtl");
    } else {
      document.documentElement.setAttribute("dir", "ltr");
    }
    document.documentElement.setAttribute("lang", state.currentLangCode);

    var searchInput = document.getElementById("language-search-input");
    renderLanguageList(searchInput ? searchInput.value : "");

    // If reverting to English from a translated state, reload to restore clean English DOM
    // Respect Phase 7/10: skip page cross-fade on language reload
    if (state.currentLangCode === "en" && prevLang !== "en") {
      try { sessionStorage.setItem("ieo_skip_page_enter", "1"); } catch (e) {}
      window.location.reload();
      return;
    }

    ensureLanguageApplied(state.currentLangCode);
  }

  function loadSessionMessages() {
    try {
      var saved = sessionStorage.getItem("ieo_chat_history");
      if (saved) {
        var parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {}
    return [GREETING];
  }

  function saveSessionMessages(msgs) {
    state.messages = msgs;
    try {
      sessionStorage.setItem("ieo_chat_history", JSON.stringify(msgs));
    } catch (e) {}
    renderMessages();
  }

  function formatText(text) {
    if (!text) return "";
    var lines = text.split("\n");
    return lines.map(function(line) {
      if (!line.trim()) return "<div style='height:4px'></div>";
      var formatted = line
        .replace(/\*\*(.*?)\*\*/g, "<strong style='color:#17362B;font-weight:700;'>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>");
      return "<p style='margin:0 0 4px 0;line-height:1.5;'>" + formatted + "</p>";
    }).join("");
  }

  function scrollToMessage(msgId, sender) {
    var container = document.getElementById("chatbot-messages-body");
    if (!container) return;
    setTimeout(function() {
      var el = document.getElementById("chat-msg-" + msgId);
      if (sender === "bot" && el) {
        var containerRect = container.getBoundingClientRect();
        var elemRect = el.getBoundingClientRect();
        var targetScroll = container.scrollTop + (elemRect.top - containerRect.top) - 10;
        container.scrollTo({
          top: Math.max(0, targetScroll),
          behavior: "smooth"
        });
      } else {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth"
        });
      }
    }, 60);
  }

  function renderMessages() {
    var container = document.getElementById("chatbot-messages-body");
    if (!container) return;

    var html = "";
    for (var i = 0; i < state.messages.length; i++) {
      var msg = state.messages[i];
      var isUser = msg.sender === "user";
      var msgId = msg.id || ("msg-" + i);

      html += "<div id='chat-msg-" + msgId + "' style='display:flex;flex-direction:column;align-items:" + (isUser ? "flex-end" : "flex-start") + ";max-width:100%;margin-bottom:12px;'>";
      html += "  <div style='max-width:" + (isUser ? "88%" : "92%") + ";padding:12px 16px;border-radius:" + (isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px") + ";background:" + (isUser ? "linear-gradient(#2A5A45, #2A5A45)" : "rgba(255, 255, 255, 0.94)") + ";color:" + (isUser ? "#FFFFFF" : "#17362B") + ";font-size:0.88rem;line-height:1.5;box-shadow:" + (isUser ? "0 2px 8px rgba(23, 54, 43, 0.12)" : "0 2px 10px rgba(23, 54, 43, 0.05)") + ";border:" + (isUser ? "none" : "1px solid rgba(42, 90, 69, 0.16)") + ";word-break:break-word;'>";
      html += formatText(msg.text);

      // Recommended Products Cards
      if (msg.recommendedProducts && msg.recommendedProducts.length > 0) {
        html += "<div style='margin-top:12px;display:flex;flex-direction:column;gap:6px;'>";
        html += "  <div style='font-size:0.72rem;font-weight: 700;color:#2A5A45;text-transform:uppercase;letter-spacing: 0.04em;'>Quick Catalog Access:</div>";
        for (var p = 0; p < msg.recommendedProducts.length; p++) {
          var prod = msg.recommendedProducts[p];
          html += "<a href='product-detail.html?slug=" + prod.slug + "' class='chat-product-card' style='display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:rgba(42, 90, 69, 0.08);border:1px solid rgba(42, 90, 69, 0.22);border-radius:8px;text-decoration:none;transition:all 0.15s ease;'>";
          html += "  <div>";
          html += "    <div style='font-weight:700;color:#17362B;font-size:0.84rem;'>" + prod.name + "</div>";
          if (prod.botanicalName) {
            html += "    <div style='font-size:0.72rem;color:#496358;font-style:italic;'>" + prod.botanicalName + "</div>";
          }
          html += "  </div>";
          html += "  <span style='font-size:0.72rem;font-weight: 700;color:#2A5A45;background:rgba(255,255,255,0.85);padding:2px 8px;border-radius:8px;white-space:nowrap;'>MOQ " + (prod.moq || "1 kg") + "</span>";
          html += "</a>";
        }
        html += "</div>";
      }

      // Contextual Action Link Button
      if (msg.actionLink) {
        html += "<div style='margin-top:12px;'>";
        html += "  <a href='" + msg.actionLink.href + "' class='chat-action-link' style='display:inline-flex;align-items:center;gap:6px;padding:8px 16px;background-color:#2A5A45;color:#FFFFFF;border-radius:8px;font-size:0.82rem;font-weight:700;text-decoration:none;box-shadow:0 1px 3px rgba(23, 54, 43, 0.08);transition:all 0.15s ease;'>";
        html += "    <span>" + msg.actionLink.label + "</span>";
        html += "    <svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.5'><path d='M5 12h14'></path><path d='m12 5 7 7-7 7'></path></svg>";
        html += "  </a>";
        html += "</div>";
      }

      // Fallback Escalation Options
      if (msg.isFallback) {
        var queryParam = encodeURIComponent(msg.queryForEscalation || "");
        html += "<div style='margin-top:12px;display:flex;flex-direction:column;gap:8px;'>";
        html += "  <a href='tel:+918043807715' style='display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 14px;background-color:#2A5A45;color:#FFFFFF;border-radius:8px;font-weight:700;font-size:0.82rem;text-decoration:none;box-shadow:0 1px 3px rgba(23, 54, 43, 0.08);'>";
        html += "    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'></path></svg>";
        html += "    <span>Call Technical Desk (+91 8043807715)</span>";
        html += "  </a>";
        html += "  <a href='https://wa.me/919410637171?text=" + encodeURIComponent("Hello India Essential Oils Commercial Desk. Inquiry from Website Chat: " + (msg.queryForEscalation || "")) + "' target='_blank' rel='noopener noreferrer' style='display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:8px 14px;background-color:rgba(42, 90, 69, 0.12);border:1px solid rgba(42, 90, 69, 0.35);color:#2A5A45;border-radius:8px;font-weight:700;font-size:0.82rem;text-decoration:none;'>";
        html += "    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'></path></svg>";
        html += "    <span>WhatsApp Commercial Desk (+91 94106 37171)</span>";
        html += "  </a>";
        html += "  <a href='mailto:rahul@motherherbs.com?subject=Wholesale%20Botanical%20Inquiry&body=" + queryParam + "' style='display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:8px 14px;background-color:rgba(42, 90, 69, 0.12);border:1px solid rgba(42, 90, 69, 0.3);color:#2A5A45;border-radius:8px;font-weight:700;font-size:0.82rem;text-decoration:none;'>";
        html += "    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><rect width='20' height='16' x='2' y='4' rx='2'></rect><path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'></path></svg>";
        html += "    <span>Email Technical Sales Team</span>";
        html += "  </a>";
        html += "  <a href='contact.html' style='display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:8px 14px;background-color:rgba(42, 90, 69, 0.12);border:1px solid rgba(42, 90, 69, 0.3);color:#2A5A45;border-radius:8px;font-weight:700;font-size:0.82rem;text-decoration:none;'>";
        html += "    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'></path><polyline points='14 2 14 8 20 8'></polyline><line x1='16' y1='13' x2='8' y2='13'></line><line x1='16' y1='17' x2='8' y2='17'></line><polyline points='10 9 9 9 8 9'></polyline></svg>";
        html += "    <span>Corporate Contact &amp; Office</span>";
        html += "  </a>";
        html += "</div>";
      }

      html += "  </div>";
      html += "  <span style='font-size:0.68rem;color:#8FB8A2;margin-top:3px;padding:0 4px;'>" + (msg.timestamp || "Just now") + "</span>";
      html += "</div>";
    }

    // Popular Questions & Technical Queries (Shown when conversation is fresh)
    if (state.messages.length <= 2) {
      html += "<div class='chatbot-popular-questions' style='margin-top:4px;display:flex;flex-direction:column;gap:8px;'>";
      html += "  <div style='font-size:0.72rem;font-weight: 700;color:#496358;text-transform:uppercase;letter-spacing: 0.04em;padding-left:2px;'>Popular Questions &amp; Technical Queries</div>";
      html += "  <div style='display:flex;flex-direction:column;gap:6px;'>";
      for (var q = 0; q < QUICK_QUESTIONS.length; q++) {
        var item = QUICK_QUESTIONS[q];
        html += "<button type='button' class='chat-quick-q-btn' data-query='" + item.query + "' style='text-align:start;padding:8px 12px;border-radius:8px;background-color:rgba(42, 90, 69, 0.06);border:1px solid rgba(42, 90, 69, 0.18);color:#17362B;font-size:0.82rem;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:space-between;transition:all 0.15s ease;'>";
        html += "  <span>" + item.label + "</span>";
        html += "  <span style='color:#2A5A45;font-size:0.9rem;'>&rarr;</span>";
        html += "</button>";
      }
      html += "  </div>";
      html += "</div>";
    }

    container.innerHTML = html;

    // Attach click listeners to quick question buttons
    var qBtns = container.querySelectorAll(".chat-quick-q-btn");
    qBtns.forEach(function(btn) {
      btn.addEventListener("click", function() {
        var query = btn.getAttribute("data-query");
        handleSend(query);
      });
    });

    // Close chat on mobile if a link inside chat is clicked
    if (window.innerWidth <= 768) {
      var links = container.querySelectorAll("a");
      links.forEach(function(l) {
        l.addEventListener("click", function() {
          toggleChat(false);
        });
      });
    }
  }

  function handleSend(text) {
    var query = (text || "").trim();
    if (!query) return;

    var userMsg = {
      id: "user-" + Date.now(),
      sender: "user",
      text: query,
      timestamp: "Just now"
    };

    var currentList = state.messages.concat([userMsg]);
    saveSessionMessages(currentList);
    scrollToMessage(userMsg.id, "user");

    // Match response using ChatbotMatcher
    var matcher = global.ChatbotMatcher;
    var faqs = global.CHATBOT_FAQS || [];
    var match = matcher ? matcher.matchFaq(query, faqs) : null;

    setTimeout(function() {
      if (match) {
        var botMsg = {
          id: "bot-" + Date.now(),
          sender: "bot",
          text: match.answer,
          actionLink: match.actionLink,
          recommendedProducts: match.recommendedProducts,
          timestamp: "Just now"
        };
        saveSessionMessages(state.messages.concat([botMsg]));
        scrollToMessage(botMsg.id, "bot");
      } else {
        var fallbackMsg = {
          id: "bot-" + Date.now(),
          sender: "bot",
          text: "I'm not able to find an exact answer for that in our botanical database. Connect with our export desk directly for immediate technical assistance:",
          isFallback: true,
          queryForEscalation: query,
          timestamp: "Just now"
        };
        saveSessionMessages(state.messages.concat([fallbackMsg]));
        scrollToMessage(fallbackMsg.id, "bot");
      }
    }, 200);
  }

  function renderLanguageList(filterQuery) {
    var container = document.getElementById("language-list-container");
    if (!container) return;

    var q = (filterQuery || "").trim().toLowerCase();
    var html = "";

    if (!q) {
      // Suggested Languages Grid
      html += "<div style='margin-bottom:8px;'>";
      html += "  <div style='font-size:0.7rem;font-weight: 700;text-transform:uppercase;letter-spacing: 0.04em;color:#496358;margin-bottom:8px;padding-left:4px;'>Suggested Languages</div>";
      html += "  <div style='display:grid;grid-template-columns:repeat(2, 1fr);gap:6px;'>";

      for (var s = 0; s < SUGGESTED_CODES.length; s++) {
        var slang = getLanguageInfo(SUGGESTED_CODES[s]);
        var isSelected = slang.code === state.currentLangCode;
        var sBoldLabel = getDisplayNameInSelectedLang(slang, state.currentLangCode);
        var isLongBold = sBoldLabel.length > 15;
        var boldStyle = isLongBold
          ? "font-size:0.65rem;font-weight:700;line-height:1.1;white-space:normal;word-break:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;"
          : "font-size:0.82rem;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
        var subStyle = isLongBold
          ? "font-size:0.62rem;color:#496358;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
          : "font-size:0.68rem;color:#496358;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
        var btnPad = isLongBold ? "4px 10px" : "8px 10px";
        html += "<button type='button' class='lang-opt-btn' data-code='" + slang.code + "' style='display:flex;align-items:center;justify-content:space-between;gap:4px;padding:" + btnPad + ";border-radius:10px;border:" + (isSelected ? "1.5px solid #2A5A45" : "1px solid rgba(42, 90, 69,0.18)") + ";background:" + (isSelected ? "rgba(42, 90, 69,0.14)" : "rgba(42, 90, 69,0.05)") + ";color:#17362B;cursor:pointer;text-align:start;height:46px;min-height:46px;max-height:46px;box-sizing:border-box;overflow:hidden;'>";
        html += "  <div style='display:flex;flex-direction:column;justify-content:center;min-width:0;flex:1;'>";
        html += "    <span class='notranslate' translate='no' style='" + boldStyle + "'>" + sBoldLabel + "</span>";
        html += "    <span class='notranslate' translate='no' style='" + subStyle + "'>" + slang.name + "</span>";
        html += "  </div>";
        if (isSelected) {
          html += "  <div style='width:16px;height:16px;border-radius:50%;background:#2A5A45;display:flex;align-items:center;justify-content:center;color:#FFF;flex-shrink:0;'><svg width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3'><polyline points='20 6 9 17 4 12'></polyline></svg></div>";
        }
        html += "</button>";
      }
      html += "  </div>";
      html += "</div>";

      // Alphabetical All Languages
      html += "<div>";
      html += "  <div style='font-size:0.7rem;font-weight: 700;text-transform:uppercase;letter-spacing: 0.04em;color:#496358;margin:10px 0 8px;padding-left:4px;'>All Languages</div>";
      html += "  <div style='display:flex;flex-direction:column;gap:4px;'>";
      for (var a = 0; a < ALL_LANGUAGES.length; a++) {
        var lang = ALL_LANGUAGES[a];
        var isSel = lang.code === state.currentLangCode;
        var aBoldLabel = getDisplayNameInSelectedLang(lang, state.currentLangCode);
        html += "<button type='button' class='lang-opt-btn' data-code='" + lang.code + "' style='display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:10px;border:none;background:" + (isSel ? "rgba(42, 90, 69,0.12)" : "transparent") + ";color:#17362B;cursor:pointer;text-align:start;transition:background 0.15s;'>";
        html += "  <div style='display:flex;align-items:center;gap:8px;'>";
        html += "    <span class='notranslate' translate='no' style='font-size:0.85rem;font-weight:700;'>" + aBoldLabel + "</span>";
        html += "    <span class='notranslate' translate='no' style='font-size:0.75rem;color:#496358;'>(" + lang.name + ")</span>";
        html += "  </div>";
        if (isSel) {
          html += "  <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#2A5A45' stroke-width='3'><polyline points='20 6 9 17 4 12'></polyline></svg>";
        }
        html += "</button>";
      }
      html += "  </div>";
      html += "</div>";
    } else {
      // Filtered results
      var filtered = ALL_LANGUAGES.filter(function(l) {
        var localizedBold = getDisplayNameInSelectedLang(l, state.currentLangCode).toLowerCase();
        return l.name.toLowerCase().includes(q) || l.nativeName.toLowerCase().includes(q) || localizedBold.includes(q) || l.code.toLowerCase().includes(q);
      });

      if (filtered.length === 0) {
        html += "<div style='text-align:center;padding:24px 12px;color:#496358;font-size:0.85rem;'>No languages match &ldquo;" + filterQuery + "&rdquo;</div>";
      } else {
        html += "<div style='display:flex;flex-direction:column;gap:4px;'>";
        for (var f = 0; f < filtered.length; f++) {
          var flang = filtered[f];
          var isFsel = flang.code === state.currentLangCode;
          var fBoldLabel = getDisplayNameInSelectedLang(flang, state.currentLangCode);
          html += "<button type='button' class='lang-opt-btn' data-code='" + flang.code + "' style='display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:10px;border:none;background:" + (isFsel ? "rgba(42, 90, 69,0.12)" : "transparent") + ";color:#17362B;cursor:pointer;text-align:start;'>";
          html += "  <div style='display:flex;align-items:center;gap:8px;'>";
          html += "    <span class='notranslate' translate='no' style='font-size:0.85rem;font-weight:700;'>" + fBoldLabel + "</span>";
          html += "    <span class='notranslate' translate='no' style='font-size:0.75rem;color:#496358;'>(" + flang.name + ")</span>";
          html += "  </div>";
          if (isFsel) {
            html += "  <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#2A5A45' stroke-width='3'><polyline points='20 6 9 17 4 12'></polyline></svg>";
          }
          html += "</button>";
        }
        html += "</div>";
      }
    }

    container.innerHTML = html;

    // Attach listeners
    var optBtns = container.querySelectorAll(".lang-opt-btn");
    optBtns.forEach(function(btn) {
      btn.addEventListener("click", function() {
        var code = btn.getAttribute("data-code");
        setLanguage(code);
        toggleLangModal(false);
      });
    });
  }

  function toggleLangModal(open) {
    state.isLangOpen = typeof open === "boolean" ? open : !state.isLangOpen;
    var modal = document.getElementById("language-modal");
    var btn = document.getElementById("language-trigger-btn");
    var tooltip = document.getElementById("language-tooltip");
    var backdrop = document.getElementById("dock-mobile-backdrop");

    if (tooltip) tooltip.style.display = "none";

    if (state.isLangOpen) {
      // Close chatbot if open
      if (state.isChatOpen) toggleChat(false);
      if (modal) {
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        renderLanguageList("");
        var input = document.getElementById("language-search-input");
        if (input) {
          input.value = "";
          setTimeout(function() { input.focus(); }, 60);
        }
      }
      if (btn) {
        btn.style.backgroundColor = "rgba(23, 54, 43, 0.9)";
        btn.style.color = "#FFFFFF";
        btn.setAttribute("aria-expanded", "true");
      }
      if (backdrop && window.innerWidth <= 768) {
        backdrop.classList.add("is-open");
      }
    } else {
      if (modal) {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
      }
      if (btn) {
        btn.style.backgroundColor = "rgba(245, 246, 242, 0.88)";
        btn.style.color = "#17362B";
        btn.setAttribute("aria-expanded", "false");
      }
      if (backdrop && !state.isChatOpen) backdrop.classList.remove("is-open");
    }
  }

  function toggleChat(open) {
    state.isChatOpen = typeof open === "boolean" ? open : !state.isChatOpen;
    var chatWindow = document.getElementById("chatbot-window");
    var toggleBtn = document.getElementById("chatbot-toggle-btn");
    var iconMsg = document.getElementById("chatbot-icon-msg");
    var iconClose = document.getElementById("chatbot-icon-close");
    var tooltip = document.getElementById("chatbot-tooltip");
    var inputEl = document.getElementById("chatbot-input");
    var backdrop = document.getElementById("dock-mobile-backdrop");

    if (tooltip) tooltip.style.display = "none";

    if (state.isChatOpen) {
      // Close language modal if open
      if (state.isLangOpen) toggleLangModal(false);
      if (chatWindow) {
        chatWindow.classList.add("is-open");
        chatWindow.setAttribute("aria-hidden", "false");
      }
      if (iconMsg) iconMsg.style.display = "none";
      if (iconClose) iconClose.style.display = "block";
      if (toggleBtn) {
        toggleBtn.style.backgroundColor = "#2A5A45";
        toggleBtn.setAttribute("aria-label", "Close AI Botanical Consultant");
        toggleBtn.setAttribute("aria-expanded", "true");
      }
      if (window.innerWidth <= 768) {
        document.body.classList.add("chatbot-open-mobile");
        document.body.style.overflow = "hidden";
        if (backdrop) backdrop.classList.add("is-open");
      }
      renderMessages();
      if (inputEl) {
        setTimeout(function() { inputEl.focus(); }, 80);
      }
    } else {
      if (chatWindow) {
        chatWindow.classList.remove("is-open");
        chatWindow.setAttribute("aria-hidden", "true");
      }
      if (iconMsg) iconMsg.style.display = "block";
      if (iconClose) iconClose.style.display = "none";
      if (toggleBtn) {
        toggleBtn.style.backgroundColor = "rgba(42, 90, 69, 0.92)";
        toggleBtn.setAttribute("aria-label", "Open AI Botanical Consultant");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
      document.body.classList.remove("chatbot-open-mobile");
      document.body.style.overflow = "";
      if (backdrop && !state.isLangOpen) backdrop.classList.remove("is-open");
    }
  }

  function initChatbotUI() {
    if (document.getElementById("floating-actions-dock")) return;

    state.currentLangCode = getStoredLanguage();
    state.messages = loadSessionMessages();
    var currentLang = getLanguageInfo(state.currentLangCode);

    // Create Mobile Backdrop directly on body (styled & transitioned via CSS .is-open)
    var backdrop = document.createElement("div");
    backdrop.id = "dock-mobile-backdrop";
    document.body.appendChild(backdrop);

    // Create Floating Actions Dock
    var dock = document.createElement("div");
    dock.id = "floating-actions-dock";
    dock.className = "floating-actions-dock";
    dock.style.position = "fixed";
    dock.style.bottom = "calc(20px + env(safe-area-inset-bottom, 0px))";
    dock.style.insetInlineEnd = "calc(20px + env(safe-area-inset-right, 0px))";
    dock.style.zIndex = "9998";
    dock.style.display = "flex";
    dock.style.alignItems = "center";
    dock.style.justifyContent = "flex-end";
    dock.style.gap = "10px";
    dock.style.fontFamily = "var(--font-inter)";

    dock.innerHTML = 
      "<!-- 1. Language Selector Floating Container -->" +
      "<div class='language-floating-container' id='language-floating-container' style='position:relative;display:inline-flex;align-items:center;justify-content:center;'>" +
      "  <div id='language-tooltip' style='display:none;position:absolute;bottom:calc(100% + 10px);inset-inline-end:0;background-color:rgba(23, 54, 43,0.94);color:#FFFFFF;font-size:0.82rem;font-weight:700;padding:8px 14px;border-radius:8px;box-shadow:0 1px 3px rgba(23, 54, 43, 0.08);white-space:nowrap;border:1px solid rgba(42, 90, 69,0.35);pointer-events:none;z-index:10002;'>" +
      "    Select Language (<span id='lang-tooltip-name'>" + currentLang.name + "</span>)" +
      "  </div>" +
      "  <button type='button' id='language-trigger-btn' class='language-trigger-btn' aria-label='Change language, currently " + currentLang.name + "' style='height:50px;padding:0 18px;border-radius:8px;background-color:rgba(245,246,242,0.88);color:#17362B;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid rgba(42, 90, 69,0.35);box-shadow:0 1px 3px rgba(23, 54, 43, 0.08);cursor:pointer;transition:transform 0.2s cubic-bezier(0.16,1,0.3,1), box-shadow 0.2s, background-color 0.2s;box-sizing:border-box;'>" +
      "    <svg width='22' height='22' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg' style='flex-shrink:0;'>" +
      "      <path d='M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z' fill='#2A5A45'/>" +
      "    </svg>" +
      "    <span id='language-current-label' class='notranslate' translate='no' style='font-size:0.88rem;font-weight:700;max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1;color:#17362B;'>" + getDisplayNameInSelectedLang(currentLang, state.currentLangCode) + "</span>" +
      "  </button>" +
      "</div>" +

      "<!-- 2. Chatbot Floating Trigger Container -->" +
      "<div class='chatbot-float-container' id='chatbot-float-container' style='position:relative;display:inline-flex;align-items:center;justify-content:center;'>" +
      "  <div id='chatbot-tooltip' style='display:none;position:absolute;bottom:calc(100% + 10px);inset-inline-end:0;background-color:rgba(23, 54, 43,0.94);color:#FFFFFF;padding:7px 14px;border-radius:8px;font-size:0.8rem;font-weight:600;white-space:nowrap;box-shadow:0 1px 3px rgba(23, 54, 43, 0.08);pointer-events:none;border:1px solid rgba(255,255,255,0.15);z-index:10002;'>" +
      "    Ask AI Botanical Consultant" +
      "  </div>" +
      "  <button type='button' id='chatbot-toggle-btn' class='liquid-glass-dock-btn' aria-label='Open AI Botanical Consultant' style='width:50px;height:50px;border-radius:8px;background-color:#2A5A45;color:#FFFFFF;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(23, 54, 43, 0.08);border:1px solid #17362B;cursor:pointer;transition:all 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.2s;box-sizing:border-box;flex-shrink:0;position:relative;'>" +
      "    <svg id='chatbot-icon-msg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'></path></svg>" +
      "    <svg id='chatbot-icon-close' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' style='display:none;'><line x1='18' y1='6' x2='6' y2='18'></line><line x1='6' y1='6' x2='18' y2='18'></line></svg>" +
      "  </button>" +
      "</div>";

    document.body.appendChild(dock);

    // Create Language Selector Modal directly on body (positioned & animated via CSS .is-open)
    var langModal = document.createElement("div");
    langModal.id = "language-modal";
    langModal.setAttribute("aria-hidden", "true");
    langModal.innerHTML = 
      "<div style='height:52px;min-height:52px;padding:0 14px;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(42, 90, 69,0.14);background-color:rgba(255,255,255,0.6);box-sizing:border-box;'>" +
      "  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' style='flex-shrink:0;'><path d='M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z' fill='#2A5A45'/></svg>" +
      "  <input id='language-search-input' type='text' placeholder='Search languages (e.g. Hindi, French)...' style='flex:1;border:none;outline:none;background:transparent;font-size:0.875rem;font-weight:600;color:#17362B;font-family:inherit;' />" +
      "  <button type='button' id='language-modal-close' aria-label='Close language selector' style='width:28px;height:28px;border-radius:8px;border:none;background:rgba(42, 90, 69,0.1);color:#17362B;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;'>" +
      "    <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><line x1='18' y1='6' x2='6' y2='18'></line><line x1='6' y1='6' x2='18' y2='18'></line></svg>" +
      "  </button>" +
      "</div>" +
      "<div id='language-list-container' style='flex:1;overflow-y:auto;padding:12px 14px 14px;display:flex;flex-direction:column;gap:10px;'></div>";
    document.body.appendChild(langModal);

    // Create Chatbot Window directly on body
    var chatWindow = document.createElement("div");
    chatWindow.id = "chatbot-window";
    chatWindow.className = "chatbot-window-panel";
    chatWindow.setAttribute("aria-hidden", "true");
    chatWindow.innerHTML = 
      "<!-- Header -->" +
      "<div style='padding:16px 20px;background:#17362B;color:#FFFFFF;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,0.12);flex-shrink:0;'>" +
      "  <div style='display:flex;align-items:center;gap:10px;'>" +
      "    <div style='width:36px;height:36px;border-radius:8px;background:#2A5A45;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(23, 54, 43, 0.08);flex-shrink:0;'>" +
      "      <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 8V4H8'></path><rect width='16' height='12' x='4' y='8' rx='2'></rect><path d='M2 14h2'></path><path d='M20 14h2'></path><path d='M15 13v2'></path><path d='M9 13v2'></path></svg>" +
      "    </div>" +
      "    <div>" +
      "      <div style='font-weight:700;font-size:0.95rem;line-height:1.2;color:#FFFFFF;'>Botanical AI Consultant</div>" +
      "      <div style='font-size:0.72rem;color:#2A5A45;display:flex;align-items:center;gap:4px;margin-top:2px;'>" +
      "        <span style='width:6px;height:6px;border-radius:50%;background:#2A5A45;display:inline-block;'></span>" +
      "        <span>278+ In-Stock Botanicals &bull; Ready to Assist</span>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "  <div style='display:flex;align-items:center;gap:6px;'>" +
      "    <button type='button' id='chatbot-reset-btn' title='Reset conversation' aria-label='Reset chat' style='background:rgba(255,255,255,0.1);border:none;border-radius:8px;color:white;padding:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.15s;'>" +
      "      <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8'></path><path d='M3 3v5h5'></path></svg>" +
      "    </button>" +
      "    <button type='button' id='chatbot-close-btn' title='Close chat window' aria-label='Close chat window' style='background:rgba(255,255,255,0.1);border:none;border-radius:8px;color:white;padding:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.15s;'>" +
      "      <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><line x1='18' y1='6' x2='6' y2='18'></line><line x1='6' y1='6' x2='18' y2='18'></line></svg>" +
      "    </button>" +
      "  </div>" +
      "</div>" +

      "<!-- Message Scroll Area -->" +
      "<div id='chatbot-messages-body' style='flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:14px;' aria-live='polite'></div>" +

      "<!-- Input Bar -->" +
      "<form id='chatbot-form' style='padding:10px 14px;border-top:1px solid rgba(42, 90, 69,0.14);background:rgba(255,255,255,0.85);display:flex;gap:8px;align-items:center;flex-shrink:0;box-sizing:border-box;'>" +
      "  <input id='chatbot-input' type='text' placeholder='Ask about lavender, essential oils, packaging, MOQ, shipping...' autocomplete='off' style='flex:1;padding:10px 14px;border-radius:8px;border:1px solid rgba(42, 90, 69,0.22);background:rgba(255,255,255,0.95);font-size:0.85rem;color:#17362B;outline:none;box-shadow:none;font-family:inherit;' />" +
      "  <button id='chatbot-send-btn' type='submit' aria-label='Send message' style='width:40px;height:40px;border-radius:8px;border:none;background:rgba(42, 90, 69,0.2);color:white;display:flex;align-items:center;justify-content:center;cursor:default;transition:all 0.15s ease;flex-shrink:0;'>" +
      "    <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><line x1='22' y1='2' x2='11' y2='13'></line><polygon points='22 2 15 22 11 13 2 9 22 2'></polygon></svg>" +
      "  </button>" +
      "</form>";
    document.body.appendChild(chatWindow);

    // Pre-render language list
    renderLanguageList("");

    // Event Bindings
    var toggleBtn = document.getElementById("chatbot-toggle-btn");
    var closeBtn = document.getElementById("chatbot-close-btn");
    var resetBtn = document.getElementById("chatbot-reset-btn");
    var inputEl = document.getElementById("chatbot-input");
    var sendBtn = document.getElementById("chatbot-send-btn");
    var chatForm = document.getElementById("chatbot-form");
    var chatbotTooltip = document.getElementById("chatbot-tooltip");

    var langBtn = document.getElementById("language-trigger-btn");
    var langCloseBtn = document.getElementById("language-modal-close");
    var langSearchInput = document.getElementById("language-search-input");
    var langTooltip = document.getElementById("language-tooltip");

    // Chatbot Tooltip Events
    toggleBtn.addEventListener("mouseenter", function() {
      if (!state.isChatOpen && chatbotTooltip) chatbotTooltip.style.display = "block";
    });
    toggleBtn.addEventListener("mouseleave", function() {
      if (chatbotTooltip) chatbotTooltip.style.display = "none";
    });

    // Language Tooltip Events
    langBtn.addEventListener("mouseenter", function() {
      if (!state.isLangOpen && langTooltip) langTooltip.style.display = "block";
    });
    langBtn.addEventListener("mouseleave", function() {
      if (langTooltip) langTooltip.style.display = "none";
    });

    // Chatbot Toggles
    toggleBtn.addEventListener("click", function() { toggleChat(); });
    closeBtn.addEventListener("click", function() { toggleChat(false); });
    resetBtn.addEventListener("click", function() {
      saveSessionMessages([GREETING]);
      try {
        sessionStorage.removeItem("ieo_chat_history");
      } catch (e) {}
    });

    // Dynamic Send Button Styling
    inputEl.addEventListener("input", function() {
      var val = inputEl.value.trim();
      if (val) {
        sendBtn.style.background = "linear-gradient(#2A5A45, #2A5A45)";
        sendBtn.style.cursor = "pointer";
        sendBtn.style.boxShadow = "0 1px 3px rgba(23, 54, 43, 0.08)";
      } else {
        sendBtn.style.background = "rgba(42, 90, 69, 0.2)";
        sendBtn.style.cursor = "default";
        sendBtn.style.boxShadow = "none";
      }
    });

    // Form Submission
    chatForm.addEventListener("submit", function(e) {
      e.preventDefault();
      var val = inputEl.value;
      inputEl.value = "";
      sendBtn.style.background = "rgba(42, 90, 69, 0.2)";
      sendBtn.style.cursor = "default";
      sendBtn.style.boxShadow = "none";
      handleSend(val);
    });

    // Language Toggles
    langBtn.addEventListener("click", function() { toggleLangModal(); });
    langCloseBtn.addEventListener("click", function() { toggleLangModal(false); });

    langSearchInput.addEventListener("input", function(e) {
      renderLanguageList(e.target.value);
    });

    // Mobile Backdrop
    backdrop.addEventListener("click", function() {
      toggleChat(false);
      toggleLangModal(false);
    });

    // Click outside on desktop closes modals
    document.addEventListener("mousedown", function(e) {
      if (state.isLangOpen) {
        if (langModal && !langModal.contains(e.target) && langBtn && !langBtn.contains(e.target)) {
          toggleLangModal(false);
        }
      }
      if (state.isChatOpen && window.innerWidth > 768) {
        if (chatWindow && !chatWindow.contains(e.target) && toggleBtn && !toggleBtn.contains(e.target)) {
          toggleChat(false);
        }
      }
    });

    // Escape key closes modals
    window.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        if (state.isLangOpen) toggleLangModal(false);
        if (state.isChatOpen) toggleChat(false);
      }
    });

    global.openChatbot = function(initialQuery) {
      toggleChat(true);
      if (initialQuery) {
        handleSend(initialQuery);
      }
    };

    // Auto-apply previously stored language if not English
    if (state.currentLangCode && state.currentLangCode !== "en") {
      persistLanguageCode(state.currentLangCode);
      if (currentLang.isRTL) {
        document.documentElement.setAttribute("dir", "rtl");
      } else {
        document.documentElement.setAttribute("dir", "ltr");
      }
      document.documentElement.setAttribute("lang", state.currentLangCode);
      ensureLanguageApplied(state.currentLangCode);
    }
  }

  if (typeof window !== "undefined") {
    window.googleTranslateElementInit = function() {
      try {
        if (window.google && window.google.translate) {
          var el = document.getElementById("google_translate_element");
          if (el && !el.querySelector("select")) {
            new window.google.translate.TranslateElement({
              pageLanguage: "en",
              autoDisplay: false
            }, "google_translate_element");
          }
          if (state.currentLangCode && state.currentLangCode !== "en") {
            ensureLanguageApplied(state.currentLangCode);
          }
        }
      } catch (e) {}
    };
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initChatbotUI);
    } else {
      initChatbotUI();
    }
  }

  global.Chatbot = {
    init: initChatbotUI,
    handleSend: handleSend,
    setLanguage: setLanguage,
    openChat: function(initialQuery) {
      toggleChat(true);
      if (initialQuery) {
        handleSend(initialQuery);
      }
    }
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = global.Chatbot;
  }
})(typeof window !== "undefined" ? window : globalThis);
