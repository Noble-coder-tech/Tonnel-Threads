(() => {
  const SESSION_KEY = "tonnel_gen_session";
  const CUSTOM_BRANDS_KEY = "tonnel_custom_brands";

  const state = {
    user: null,
    vaultTab: "proposal",
    docs: [],
    currentDoc: null,
    columns: ["Item", "Unit", "Price"],
    rows: [{ Item: "", Unit: 1, Price: 0 }],
    signatureDataUrl: ""
  };

  const $ = (id) => document.getElementById(id);

  function loadCustomBrands() {
    try {
      const extra = JSON.parse(localStorage.getItem(CUSTOM_BRANDS_KEY) || "{}");
      Object.assign(TONNEL_CONFIG.brands, extra);
    } catch {}
  }

  function renderBrandSelect() {
    const select = $("company-select");
    select.innerHTML = "";
    Object.values(TONNEL_CONFIG.brands).forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = b.name;
      select.appendChild(opt);
    });
  }

  function makeNewDoc(type = "proposal") {
    const brandId = $("company-select").value || "tonnel_tech";
    const brand = TONNEL_CONFIG.brands[brandId];
    const stamp = Date.now().toString().slice(-4);
    return {
      id: `doc_${Date.now()}`,
      type,
      brandId,
      customName: `Untitled ${type === "proposal" ? "Proposal" : "Invoice"}`,
      ref: `${brand.code}-${type === "proposal" ? "PROP" : "INV"}-2026-${stamp}`,
      date: new Date().toISOString().slice(0, 10),
      dueDate: "",
      clientName: "",
      clientContact: "",
      clientAddress: "",
      proposalTitle: "",
      proposalBody: "",
      currency: "₦",
      taxRate: 0,
      discount: 0,
      notes: "",
      stamp: "none",
      signatory: brand.defaultSignatory,
      showQR: true,
      columns: ["Item", "Unit", "Price"],
      rows: [{ Item: "", Unit: 1, Price: 0 }],
      signatureDataUrl: ""
    };
  }

  function applyDocToForm(doc) {
    state.currentDoc = doc;
    state.columns = [...(doc.columns || ["Item", "Unit", "Price"])];
    state.rows = (doc.rows && doc.rows.length) ? doc.rows.map((r) => ({ ...r })) : [{ Item: "", Unit: 1, Price: 0 }];
    state.signatureDataUrl = doc.signatureDataUrl || "";

    $("doc-custom-name").value = doc.customName || "";
    $("company-select").value = doc.brandId || "tonnel_tech";
    $("doc-ref").value = doc.ref || "";
    $("doc-date").value = doc.date || "";
    $("client-name").value = doc.clientName || "";
    $("client-contact").value = doc.clientContact || "";
    $("client-address").value = doc.clientAddress || "";
    $("proposal-title").value = doc.proposalTitle || "";
    $("proposal-body").value = doc.proposalBody || "";
    $("currency-select").value = doc.currency || "₦";
    $("invoice-tax").value = doc.taxRate ?? 0;
    $("invoice-discount").value = doc.discount ?? 0;
    $("invoice-due").value = doc.dueDate || "";
    $("invoice-notes").value = doc.notes || "";
    $("stamp-select").value = doc.stamp || "none";
    $("signatory-name").value = doc.signatory || "";
    $("toggle-qr").checked = doc.showQR !== false;

    setMode(doc.type || "proposal");
    renderEditorTable();
    drawSignatureFromData(state.signatureDataUrl);
    renderPreview();
  }

  function collectFormToDoc() {
    const d = state.currentDoc || makeNewDoc("proposal");
    d.type = document.querySelector(".mode-btn.active")?.dataset.mode || "proposal";
    d.brandId = $("company-select").value;
    d.customName = $("doc-custom-name").value.trim() || "Untitled Document";
    d.ref = $("doc-ref").value.trim();
    d.date = $("doc-date").value;
    d.dueDate = $("invoice-due").value;
    d.clientName = $("client-name").value.trim();
    d.clientContact = $("client-contact").value.trim();
    d.clientAddress = $("client-address").value.trim();
    d.proposalTitle = $("proposal-title").value.trim();
    d.proposalBody = $("proposal-body").value;
    d.currency = $("currency-select").value;
    d.taxRate = parseFloat($("invoice-tax").value) || 0;
    d.discount = parseFloat($("invoice-discount").value) || 0;
    d.notes = $("invoice-notes").value;
    d.stamp = $("stamp-select").value;
    d.signatory = $("signatory-name").value.trim();
    d.showQR = $("toggle-qr").checked;
    d.columns = [...state.columns];
    d.rows = state.rows.map((r) => ({ ...r }));
    d.signatureDataUrl = state.signatureDataUrl;
    state.currentDoc = d;
    return d;
  }

  function setMode(mode) {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    $("proposal-editor").classList.toggle("hidden", mode !== "proposal");
    $("invoice-editor").classList.toggle("hidden", mode !== "invoice");
    $("prev-proposal-view").classList.toggle("hidden", mode !== "proposal");
    $("prev-invoice-view").classList.toggle("hidden", mode !== "invoice");
    $("prev-due-wrap").classList.toggle("hidden", mode !== "invoice");
    $("prev-doc-type").textContent = mode.toUpperCase();
  }

  function renderEditorTable() {
    const thead = $("editor-invoice-table").querySelector("thead");
    const tbody = $("editor-invoice-table").querySelector("tbody");

    thead.innerHTML = `<tr>${state.columns.map((c) => `<th>${c}</th>`).join("")}<th>Del</th></tr>`;
    tbody.innerHTML = "";

    state.rows.forEach((row, rIdx) => {
      const tr = document.createElement("tr");
      state.columns.forEach((col) => {
        const td = document.createElement("td");
        const input = document.createElement("input");
        const isNum = /unit|price|qty|amount|total/i.test(col);
        input.type = isNum ? "number" : "text";
        input.value = row[col] ?? (isNum ? 0 : "");
        input.addEventListener("input", () => {
          state.rows[rIdx][col] = isNum ? (parseFloat(input.value) || 0) : input.value;
          renderPreview();
        });
        td.appendChild(input);
        tr.appendChild(td);
      });

      const delTd = document.createElement("td");
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-outline btn-sm";
      delBtn.textContent = "×";
      delBtn.onclick = () => {
        if (state.rows.length > 1) {
          state.rows.splice(rIdx, 1);
          renderEditorTable();
          renderPreview();
        }
      };
      delTd.appendChild(delBtn);
      tr.appendChild(delTd);
      tbody.appendChild(tr);
    });
  }

  function formatMoney(num, cur) {
    return `${cur}${Number(num || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function renderPreview() {
    const d = collectFormToDoc();
    const brand = TONNEL_CONFIG.brands[d.brandId] || Object.values(TONNEL_CONFIG.brands)[0];

    $("lh-logo").src = brand.logo || "";
    $("lh-brand-name").textContent = brand.name;
    $("lh-tagline").textContent = brand.tagline;
    $("lh-contacts").textContent = `${brand.phone} • ${brand.email} • ${brand.socials}`;
    $("lh-bottom-bar").textContent = `${brand.name} (Tonnel Group of Companies) • ${brand.address}`;

    $("prev-client-name").textContent = d.clientName || "Client Name";
    $("prev-client-contact").textContent = d.clientContact || "";
    $("prev-client-address").textContent = d.clientAddress || "";
    $("prev-ref").textContent = d.ref || "-";
    $("prev-date").textContent = d.date || "-";
    $("prev-due").textContent = d.dueDate || "-";

    $("prev-proposal-title").textContent = d.proposalTitle || "Proposal Title";
    $("prev-proposal-content").textContent = d.proposalBody || "Your proposal content will appear here...";

    // Invoice table preview
    const pHead = $("prev-invoice-table").querySelector("thead");
    const pBody = $("prev-invoice-table").querySelector("tbody");
    pHead.innerHTML = `<tr>${state.columns.map((c) => `<th>${c}</th>`).join("")}<th>Total</th></tr>`;
    pBody.innerHTML = "";

    let subtotal = 0;
    state.rows.forEach((row) => {
      const unit = parseFloat(row.Unit) || 0;
      const price = parseFloat(row.Price) || 0;
      const lineTotal = unit * price;
      subtotal += lineTotal;
      const cells = state.columns.map((c) => `<td>${row[c] ?? ""}</td>`).join("");
      pBody.innerHTML += `<tr>${cells}<td>${formatMoney(lineTotal, d.currency)}</td></tr>`;
    });

    const taxAmt = subtotal * (d.taxRate / 100);
    const grandTotal = Math.max(0, subtotal + taxAmt - d.discount);
    $("prev-subtotal").textContent = formatMoney(subtotal, d.currency);
    $("prev-tax").textContent = formatMoney(taxAmt, d.currency);
    $("prev-discount").textContent = `-${formatMoney(d.discount, d.currency)}`;
    $("prev-grand-total").textContent = formatMoney(grandTotal, d.currency);
    $("prev-notes").textContent = d.notes || "Thank you for doing business with Tonnel Group of Companies.";

    // Watermark / Official Seal
    const stampEl = $("prev-stamp");
    stampEl.classList.remove("wm-tonnel", "wm-paid", "wm-approved", "wm-pending");

    if (d.stamp && d.stamp !== "none") {
      if (d.stamp === "OFFICIAL SEAL") {
        stampEl.textContent = "TONNEL";
        stampEl.classList.add("wm-tonnel");
      } else {
        stampEl.textContent = d.stamp;
        if (d.stamp === "PAID") stampEl.classList.add("wm-paid");
        if (d.stamp === "APPROVED") stampEl.classList.add("wm-approved");
        if (d.stamp === "PENDING") stampEl.classList.add("wm-pending");
      }
      stampEl.classList.remove("hidden");
    } else {
      stampEl.classList.add("hidden");
    }

    // Signature
    $("prev-signatory").textContent = d.signatory || brand.defaultSignatory;
    $("prev-sig-brand").textContent = brand.name;
    const sigImg = $("prev-sig-img");
    if (state.signatureDataUrl) {
      sigImg.src = state.signatureDataUrl;
      sigImg.classList.remove("hidden");
    } else {
      sigImg.classList.add("hidden");
    }

    // QR Code
    const qrWrap = $("prev-qr-wrap");
    const qrBox = $("qrcode");
    qrWrap.classList.toggle("hidden", !d.showQR);
    if (d.showQR && window.QRCode) {
      qrBox.innerHTML = "";
      new QRCode(qrBox, {
        text: `${brand.name}|${d.ref}|${d.clientName}`,
        width: 68,
        height: 68
      });
    }
  }

  function renderVault() {
    const query = $("vault-search-input").value.trim().toLowerCase();
    const list = $("vault-list");
    list.innerHTML = "";

    const filtered = state.docs
      .filter((d) => d.type === state.vaultTab)
      .filter((d) => !query || (d.customName || "").toLowerCase().includes(query) || (d.clientName || "").toLowerCase().includes(query))
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

    if (!filtered.length) {
      list.innerHTML = `<div style="font-size:0.8rem;color:#e5d5c8;padding:8px;">No saved ${state.vaultTab}s yet.</div>`;
      return;
    }

    filtered.forEach((doc) => {
      const item = document.createElement("div");
      item.className = "vault-item";
      item.innerHTML = `
        <div class="vault-item-title">${doc.customName}</div>
        <div class="vault-item-meta"><span>${doc.ref || ""}</span><span>${doc.date || ""}</span></div>
        <div class="vault-item-actions">
          <button class="vault-mini-btn open-btn">Open</button>
          <button class="vault-mini-btn del-btn">Delete</button>
        </div>
      `;
      item.querySelector(".open-btn").onclick = () => {
        applyDocToForm(doc);
        $("sidebar").classList.remove("open");
      };
      item.querySelector(".del-btn").onclick = async (e) => {
        e.stopPropagation();
        await TonnelDB.deleteDocument(state.user.email, doc.id);
        state.docs = state.docs.filter((x) => x.id !== doc.id);
        renderVault();
      };
      list.appendChild(item);
    });
  }

  // Signature Pad
  function initSignaturePad() {
    const canvas = $("signature-pad");
    const ctx = canvas.getContext("2d");
    let drawing = false;

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const src = e.touches ? e.touches[0] : e;
      return {
        x: (src.clientX - rect.left) * (canvas.width / rect.width),
        y: (src.clientY - rect.top) * (canvas.height / rect.height)
      };
    };

    const start = (e) => {
      drawing = true;
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    };
    const move = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#2b160d";
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    };
    const end = () => {
      if (!drawing) return;
      drawing = false;
      state.signatureDataUrl = canvas.toDataURL("image/png");
      renderPreview();
    };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", end);

    $("clear-sig-btn").onclick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      state.signatureDataUrl = "";
      renderPreview();
    };
  }

  function drawSignatureFromData(dataUrl) {
    const canvas = $("signature-pad");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!dataUrl) return;
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    img.src = dataUrl;
  }

  async function enterApp(user) {
    state.user = user;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    $("login-screen").classList.add("hidden");
    $("app-shell").classList.remove("hidden");
    $("user-email").textContent = user.email;
    $("user-role").textContent = user.role;
    $("user-avatar").textContent = (user.name || user.email)[0].toUpperCase();

    state.docs = await TonnelDB.loadDocuments(user.email);
    renderVault();
    applyDocToForm(makeNewDoc("proposal"));
  }

  function bindEvents() {
    $("login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = $("login-email").value.trim().toLowerCase();
      const pass = $("login-password").value;
      const match = TONNEL_CONFIG.authorizedUsers.find(
        (u) => u.email.toLowerCase() === email && u.passwordHash === pass
      );
      if (!match) {
        $("login-error").textContent = "Invalid credentials. Only authorized Tonnel accounts can log in.";
        $("login-error").classList.remove("hidden");
        return;
      }
      $("login-error").classList.add("hidden");
      await enterApp(match);
    });

    $("logout-btn").onclick = () => {
      sessionStorage.removeItem(SESSION_KEY);
      location.reload();
    };

    $("open-sidebar-btn").onclick = () => $("sidebar").classList.add("open");
    $("close-sidebar-btn").onclick = () => $("sidebar").classList.remove("open");

    document.querySelectorAll(".vault-tab").forEach((tab) => {
      tab.onclick = () => {
        document.querySelectorAll(".vault-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.vaultTab = tab.dataset.tab;
        renderVault();
      };
    });

    $("vault-search-input").oninput = renderVault;

    $("new-doc-btn").onclick = () => applyDocToForm(makeNewDoc(state.vaultTab));

    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.onclick = () => {
        setMode(btn.dataset.mode);
        renderPreview();
      };
    });

    // Mobile editor/preview switcher
    document.querySelectorAll(".switch-btn").forEach((btn) => {
      btn.onclick = () => {
        document.querySelectorAll(".switch-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const view = btn.dataset.view;
        $("editor-panel").classList.toggle("hidden", view !== "editor");
        $("preview-panel").classList.toggle("hidden", view !== "preview");
      };
    });

    // Live inputs
    [
      "doc-custom-name", "company-select", "doc-ref", "doc-date", "client-name",
      "client-contact", "client-address", "proposal-title", "proposal-body",
      "currency-select", "invoice-tax", "invoice-discount", "invoice-due",
      "invoice-notes", "stamp-select", "signatory-name", "toggle-qr"
    ].forEach((id) => {
      $(id).addEventListener("input", renderPreview);
      $(id).addEventListener("change", renderPreview);
    });

    // Save to Firebase Realtime DB + localStorage
    $("save-doc-btn").onclick = async () => {
      const doc = collectFormToDoc();
      await TonnelDB.saveDocument(state.user.email, doc);
      const idx = state.docs.findIndex((x) => x.id === doc.id);
      if (idx >= 0) state.docs[idx] = doc;
      else state.docs.push(doc);
      state.vaultTab = doc.type;
      document.querySelectorAll(".vault-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === doc.type));
      renderVault();
      alert("Saved to Tonnel Vault!");
    };

    // Table controls
    $("add-row-btn").onclick = () => {
      const row = {};
      state.columns.forEach((c) => { row[c] = /unit|price/i.test(c) ? 0 : ""; });
      state.rows.push(row);
      renderEditorTable();
      renderPreview();
    };

    $("add-col-btn").onclick = () => {
      const name = prompt("New column name (e.g. Size, Color, Notes):");
      if (!name) return;
      state.columns.push(name.trim());
      state.rows.forEach((r) => { r[name.trim()] = ""; });
      renderEditorTable();
      renderPreview();
    };

    $("remove-col-btn").onclick = () => {
      if (state.columns.length <= 2) return alert("Keep at least 2 columns.");
      const removed = state.columns.pop();
      state.rows.forEach((r) => delete r[removed]);
      renderEditorTable();
      renderPreview();
    };

    // AI Proposal generation
    $("ai-generate-proposal-btn").onclick = async () => {
      const promptText = $("ai-proposal-prompt").value.trim();
      if (!promptText) return alert("Tell Tonnel AI a little about the proposal first.");
      const brand = TONNEL_CONFIG.brands[$("company-select").value];
      $("ai-status").textContent = "Tonnel AI is drafting your proposal...";
      $("ai-status").classList.remove("hidden");
      try {
        const text = await TonnelAI.generateProposal({
          brand,
          clientName: $("client-name").value.trim(),
          promptText
        });
        $("proposal-body").value = text;
        if (!$("proposal-title").value.trim()) $("proposal-title").value = `${brand.name} Proposal`;
        $("ai-status").textContent = "Drafted by Tonnel AI.";
        renderPreview();
      } catch (err) {
        $("ai-status").textContent = err.message;
      }
    };

    $("ai-rewrite-formal-btn").onclick = async () => {
      try {
        $("proposal-body").value = await TonnelAI.rewriteText($("proposal-body").value, "formal");
        renderPreview();
      } catch (err) { alert(err.message); }
    };

    $("ai-rewrite-punchy-btn").onclick = async () => {
      try {
        $("proposal-body").value = await TonnelAI.rewriteText($("proposal-body").value, "punchy");
        renderPreview();
      } catch (err) { alert(err.message); }
    };

    // Convert Proposal -> Invoice
    $("convert-to-invoice-btn").onclick = () => {
      const cur = collectFormToDoc();
      cur.type = "invoice";
      cur.ref = cur.ref.replace("PROP", "INV");
      if (cur.proposalTitle && !state.rows[0]?.Item) {
        state.rows = [{ Item: cur.proposalTitle, Unit: 1, Price: 0 }];
      }
      applyDocToForm(cur);
    };

    // AI Invoice parser
    $("ai-parse-invoice-btn").onclick = async () => {
      const promptText = $("ai-invoice-prompt").value.trim();
      if (!promptText) return alert("Enter items for Tonnel AI to parse.");
      try {
        const rows = await TonnelAI.parseInvoiceItems(promptText);
        state.columns = ["Item", "Unit", "Price"];
        state.rows = rows.ma