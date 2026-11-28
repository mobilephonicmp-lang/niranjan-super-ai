import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

const agents = [
  { icon: "🧾", name: "GST & Tax", desc: "GSTR-1, GSTR-3B आणि GST गणना", prompt: "माझ्या GST कामात मदत करा" },
  { icon: "📦", name: "Sale-Purchase", desc: "खरेदी, विक्री आणि स्टॉक व्यवस्थापन", prompt: "माझा Sale-Purchase हिशोब तयार करा" },
  { icon: "💬", name: "Letter Agent", desc: "मराठी सरकारी पत्रे व अर्ज", prompt: "मला मराठीत सरकारी पत्र तयार करायचे आहे" },
  { icon: "📊", name: "Excel Agent", desc: "Excel, रिपोर्ट आणि Data Analysis", prompt: "माझ्या डेटावर Excel रिपोर्ट तयार करा" },
  { icon: "📄", name: "PDF & Documents", desc: "PDF, Word आणि कागदपत्रे", prompt: "माझे कागदपत्र तयार करा" },
  { icon: "📽️", name: "PPT Agent", desc: "प्रेझेंटेशन आणि स्लाइड्स", prompt: "माझे Presentation तयार करा" },
  { icon: "🎨", name: "Design Agent", desc: "मोफत लोगो डिझाइन तयार करा आणि SVG डाउनलोड करा", prompt: "माझ्या ब्रँडसाठी लोगोची संकल्पना, रंगसंगती आणि फॉन्ट सुचवा." },
  { icon: "🎬", name: "Video Agent", desc: "व्हिडिओ आणि जाहिरात संकल्पना", prompt: "माझ्यासाठी जाहिरात व्हिडिओची योजना करा" },
  { icon: "📱", name: "Social Media", desc: "Instagram पोस्ट आणि मार्केटिंग", prompt: "माझ्या व्यवसायासाठी Instagram पोस्ट तयार करा" },
  { icon: "🌐", name: "Website Agent", desc: "वेबसाइट आणि वेब अॅप विकास", prompt: "माझ्यासाठी वेबसाइट तयार करा" },
  { icon: "💻", name: "Coding Agent", desc: "Software आणि App Development", prompt: "माझ्या सॉफ्टवेअरमध्ये मदत करा" },
  { icon: "🎵", name: "Music Agent", desc: "गाणी आणि संगीत निर्मिती", prompt: "माझ्यासाठी नवीन गाण्याची कल्पना तयार करा" },
];

function App() {
  const [message, setMessage] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("सर्वसाधारण सहाय्यक");
  const [logoName, setLogoName] = useState("");
  const [logoStyle, setLogoStyle] = useState("गोल");
  const [logoColor, setLogoColor] = useState("#1689e8");
  const [logoSvg, setLogoSvg] = useState("");
  const [adBrand, setAdBrand] = useState("");
  const [adHeadline, setAdHeadline] = useState("तुमच्या आवडीचा सुगंध");
  const [adTagline, setAdTagline] = useState("प्रत्येक क्षणाला खास बनवा");
  const [adTheme, setAdTheme] = useState("केशरी");
  const [adPhoto, setAdPhoto] = useState("");
  const adCanvasRef = useRef(null);
  const [active, setActive] = useState("सर्व Agents");
  const [notice, setNotice] = useState("");
  const [reply, setReply] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("मराठी");
  const [entryType, setEntryType] = useState("विक्री");
  const [selectedInvoiceId, setSelectedInvoiceId] = useState("");
  const [selectedPurchaseInvoiceId, setSelectedPurchaseInvoiceId] = useState("");
  const [reportMonth, setReportMonth] = useState(new Date().toISOString().slice(0, 7));
  const [expenseName, setExpenseName] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("भाडे");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseDate, setExpenseDate] = useState(new Date().toISOString().slice(0, 10));
  const [expenseNote, setExpenseNote] = useState("");
  const [expenses, setExpenses] = useState(() => {
    try { return JSON.parse(localStorage.getItem("niranjan_expenses") || "[]"); }
    catch { return []; }
  });
  useEffect(() => { localStorage.setItem("niranjan_expenses", JSON.stringify(expenses)); }, [expenses]);
  const [accounts, setAccounts] = useState(() => { try { return JSON.parse(localStorage.getItem("niranjan_accounts") || "[]"); } catch { return []; } });
  useEffect(() => { localStorage.setItem("niranjan_accounts", JSON.stringify(accounts)); }, [accounts]);
  const [accountName, setAccountName] = useState("");
  const [accountType, setAccountType] = useState("बँक");
  const [accountOpening, setAccountOpening] = useState("0");
  const [contactName, setContactName] = useState("");
  const [contactType, setContactType] = useState("ग्राहक");
  const [contactPhone, setContactPhone] = useState("");
  const [contactAddress, setContactAddress] = useState("");
  const [contactGstin, setContactGstin] = useState("");
  const [contactState, setContactState] = useState("");
  const [businessProfile, setBusinessProfile] = useState(() => { try { return JSON.parse(localStorage.getItem("niranjan_business_profile") || "{}"); } catch { return {}; } });
  useEffect(() => { localStorage.setItem("niranjan_business_profile", JSON.stringify(businessProfile)); }, [businessProfile]);
  const [contacts, setContacts] = useState(() => { try { return JSON.parse(localStorage.getItem("niranjan_contacts") || "[]"); } catch { return []; } });
  useEffect(() => { localStorage.setItem("niranjan_contacts", JSON.stringify(contacts)); }, [contacts]);
  const [openingStocks, setOpeningStocks] = useState(() => { try { return JSON.parse(localStorage.getItem("niranjan_opening_stock") || "[]"); } catch { return []; } });
  useEffect(() => { localStorage.setItem("niranjan_opening_stock", JSON.stringify(openingStocks)); }, [openingStocks]);
  const [openingItem, setOpeningItem] = useState("");
  const [openingQuantity, setOpeningQuantity] = useState("0");
  const [openingUnit, setOpeningUnit] = useState("नग");
  const [openingHsn, setOpeningHsn] = useState("");
  const [party, setParty] = useState("");
  const [invoice, setInvoice] = useState("");
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [rate, setRate] = useState("");
  const [gstRate, setGstRate] = useState("18");
  const [hsnCode, setHsnCode] = useState("");
  const [unitName, setUnitName] = useState("नग");
  const [partyGSTIN, setPartyGSTIN] = useState("");
  const [placeOfSupply, setPlaceOfSupply] = useState("");
  const [taxType, setTaxType] = useState("CGST+SGST");
  const [entryDate, setEntryDate] = useState(new Date().toISOString().slice(0, 10));
  const [paymentParty, setPaymentParty] = useState("");
  const [paymentType, setPaymentType] = useState("ग्राहकाकडून मिळाले");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState("UPI");
  const [paymentAccount, setPaymentAccount] = useState("Cash");
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().slice(0, 10));
  const [paymentNote, setPaymentNote] = useState("");
  const [payments, setPayments] = useState(() => {
    try { return JSON.parse(localStorage.getItem("niranjan_payments") || "[]"); }
    catch { return []; }
  });
  useEffect(() => { localStorage.setItem("niranjan_payments", JSON.stringify(payments)); }, [payments]);
  const [transactions, setTransactions] = useState(() => {
    try { return JSON.parse(localStorage.getItem("niranjan_transactions") || "[]"); }
    catch { return []; }
  });
  useEffect(() => { localStorage.setItem("niranjan_transactions", JSON.stringify(transactions)); }, [transactions]);
  const taxableAmount = Math.max(0, Number(quantity) || 0) * Math.max(0, Number(rate) || 0);
  const gstAmount = taxableAmount * (Math.max(0, Number(gstRate) || 0) / 100);
  const grandTotal = taxableAmount + gstAmount;
  function handlePartyChange(value) {
    setParty(value);
    const match = contacts.find(c => c.name.trim().toLocaleLowerCase() === value.trim().toLocaleLowerCase());
    if (match) { setPartyGSTIN(match.gstin || ""); setPlaceOfSupply(match.state || ""); }
  }
  function saveBusinessProfile(e) {
    e.preventDefault();
    setBusinessProfile(prev => ({ ...prev, name: String(prev.name || "").trim(), address: String(prev.address || "").trim(), gstin: String(prev.gstin || "").trim().toUpperCase(), phone: String(prev.phone || "").trim(), state: String(prev.state || "").trim() }));
    setNotice("व्यवसायाची माहिती जतन झाली. ती PDF मसुद्यात दिसेल.");
  }
  function saveTransaction(e) {
    e.preventDefault();
    if (!party.trim() || !item.trim() || !(Number(quantity) > 0) || rate === "" || !(Number(rate) >= 0)) {
      setNotice("कृपया पार्टीचे नाव, वस्तू, प्रमाण आणि दर योग्य भरा.");
      return;
    }
    const record = { id: Date.now(), type: entryType, party: party.trim(), invoice: invoice.trim(), partyGSTIN: partyGSTIN.trim().toUpperCase(), placeOfSupply: placeOfSupply.trim(), taxType, item: item.trim(), hsn: hsnCode.trim(), unit: unitName, quantity: Number(quantity), rate: Number(rate), gstRate: Number(gstRate) || 0, taxable: taxableAmount, gst: gstAmount, cgst: taxType === "CGST+SGST" ? gstAmount / 2 : 0, sgst: taxType === "CGST+SGST" ? gstAmount / 2 : 0, igst: taxType === "IGST" ? gstAmount : 0, total: grandTotal, date: entryDate };
    setTransactions(prev => [record, ...prev]);
    setParty(""); setInvoice(""); setPartyGSTIN(""); setPlaceOfSupply(""); setHsnCode(""); setItem(""); setQuantity("1"); setRate("");
    setNotice("नोंद जतन झाली. डेटा सध्या याच ब्राउझरमध्ये साठवला आहे.");
  }
  function deleteTransaction(id) {
    if (window.confirm("ही नोंद हटवायची आहे का?")) setTransactions(prev => prev.filter(row => row.id !== id));
  }

  const salesRows = transactions.filter(row => row.type === "विक्री");
  const purchaseRows = transactions.filter(row => row.type === "खरेदी");
  const salesTotal = salesRows.reduce((sum, row) => sum + Number(row.total || 0), 0);
  const purchaseTotal = purchaseRows.reduce((sum, row) => sum + Number(row.total || 0), 0);
  const salesGST = salesRows.reduce((sum, row) => sum + Number(row.gst || 0), 0);
  const selectedInvoice = salesRows.find(row => String(row.id) === selectedInvoiceId) || salesRows[0] || null;
  const selectedPurchaseInvoice = purchaseRows.find(row => String(row.id) === selectedPurchaseInvoiceId) || purchaseRows[0] || null;

  function escapeInvoiceText(value) {
    return String(value ?? "").replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
  }

  function printInvoice() {
    if (!selectedInvoice) {
      setNotice("PDF बिल तयार करण्यासाठी आधी विक्रीची नोंद जतन करा.");
      return;
    }
    const row = selectedInvoice;
    const popup = window.open("", "_blank", "width=850,height=900");
    if (!popup) {
      setNotice("PDF विंडो उघडली नाही. ब्राउझरमध्ये pop-up परवानगी द्या.");
      return;
    }
    const money = value => "₹" + Number(value || 0).toFixed(2);
    const invoiceNo = row.invoice || ("SALE-" + String(row.id).slice(-6));
    popup.document.write(`<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Invoice ${escapeInvoiceText(invoiceNo)}</title><style>
      *{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#172536;margin:0;padding:28px;background:#fff}.sheet{max-width:760px;margin:auto;border:1px solid #cbd5e1;padding:28px}.top{display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid #1d5d91;padding-bottom:18px}.brand{font-size:23px;font-weight:800;color:#14558a}.muted{color:#64748b;font-size:12px;line-height:1.6}.tag{font-size:22px;font-weight:800;text-align:right}.meta{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:22px 0}.box{background:#f5f8fb;padding:13px;border:1px solid #dbe4ed;border-radius:8px}.label{font-size:11px;color:#64748b;margin-bottom:5px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{border:1px solid #cbd5e1;padding:11px;text-align:left;font-size:13px}th{background:#edf4fa}.num{text-align:right}.totals{width:300px;margin:16px 0 0 auto}.totals div{display:flex;justify-content:space-between;padding:7px 0}.grand{font-size:18px;font-weight:800;border-top:2px solid #1d5d91;margin-top:5px;padding-top:12px!important}.note{margin-top:26px;padding-top:12px;border-top:1px solid #cbd5e1}.actions{text-align:center;margin:20px}.actions button{padding:11px 18px;background:#14558a;color:#fff;border:0;border-radius:8px;font-size:15px}@media print{body{padding:0}.sheet{border:0;max-width:none}.actions{display:none}}@media(max-width:560px){body{padding:8px}.sheet{padding:14px}.top{flex-direction:column}.tag{text-align:left}.meta{grid-template-columns:1fr}}
      </style></head><body><div class="sheet"><div class="top"><div><div class="brand">${escapeInvoiceText(businessProfile.name || "NIRANJAN SUPER AI")}</div><div class="muted">${escapeInvoiceText(businessProfile.address || "व्यवसायाचा पत्ता भरणे बाकी")}<br>${businessProfile.phone ? "मोबाईल: " + escapeInvoiceText(businessProfile.phone) + "<br>" : ""}${businessProfile.gstin ? "GSTIN: " + escapeInvoiceText(businessProfile.gstin) : "GSTIN भरणे बाकी"}</div></div><div class="tag">विक्री बिल<br><span class="muted">TAX INVOICE DRAFT</span></div></div><div class="meta"><div class="box"><div class="label">ग्राहकाचे नाव</div><strong>${escapeInvoiceText(row.party)}</strong><div class="muted">${row.partyGSTIN ? "GSTIN: " + escapeInvoiceText(row.partyGSTIN) + "<br>" : ""}${row.placeOfSupply ? "पुरवठ्याचे ठिकाण: " + escapeInvoiceText(row.placeOfSupply) : ""}</div></div><div class="box"><div class="label">बिल क्रमांक / दिनांक</div><strong>${escapeInvoiceText(invoiceNo)}</strong><div class="muted">${escapeInvoiceText(row.date || "")}</div></div></div><table><thead><tr><th>वस्तू / सेवा</th><th>HSN/SAC</th><th class="num">प्रमाण</th><th>युनिट</th><th class="num">दर</th><th class="num">GST दर</th><th class="num">एकूण</th></tr></thead><tbody><tr><td>${escapeInvoiceText(row.item)}</td><td>${escapeInvoiceText(row.hsn || "")}</td><td class="num">${escapeInvoiceText(row.quantity)}</td><td>${escapeInvoiceText(row.unit || "")}</td><td class="num">${money(row.rate)}</td><td class="num">${escapeInvoiceText(row.gstRate)}%</td><td class="num">${money(row.total)}</td></tr></tbody></table><div class="totals"><div><span>करपात्र रक्कम</span><strong>${money(row.taxable)}</strong></div><div><span>CGST</span><strong>${money(row.cgst)}</strong></div><div><span>SGST</span><strong>${money(row.sgst)}</strong></div><div><span>IGST</span><strong>${money(row.igst)}</strong></div><div class="grand"><span>एकूण देय</span><span>${money(row.total)}</span></div></div><div class="note muted">टीप: हा प्राथमिक बिल मसुदा आहे. अधिकृत GST Tax Invoice म्हणून वापरण्यापूर्वी विक्रेत्याचे कायदेशीर नाव, पूर्ण पत्ता, GSTIN, ग्राहकाचा पत्ता/GSTIN, HSN/SAC, CGST/SGST किंवा IGST विभागणी, place of supply आणि लागू नियम तपासून भरा. या प्रणालीतील GST गणना प्राथमिक आहे.</div></div><div class="actions"><button onclick="window.print()">Print / Save as PDF</button></div><script>window.onload=()=>setTimeout(()=>window.print(),300)</script></body></html>`);
    popup.document.close();
    setNotice("बिल उघडले आहे. Print पर्यायात Save as PDF निवडा.");
  }
  function printPurchaseInvoice() {
    if (!selectedPurchaseInvoice) {
      setNotice("PDF खरेदी बिल तयार करण्यासाठी आधी खरेदीची नोंद जतन करा.");
      return;
    }
    const row = selectedPurchaseInvoice;
    const popup = window.open("", "_blank", "width=850,height=900");
    if (!popup) {
      setNotice("PDF विंडो उघडली नाही. ब्राउझरमध्ये pop-up परवानगी द्या.");
      return;
    }
    const money = value => "₹" + Number(value || 0).toFixed(2);
    const invoiceNo = row.invoice || ("PUR-" + String(row.id).slice(-6));
    popup.document.write(`<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Purchase ${escapeInvoiceText(invoiceNo)}</title><style>
      *{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#172536;margin:0;padding:28px;background:#fff}.sheet{max-width:760px;margin:auto;border:1px solid #cbd5e1;padding:28px}.top{display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid #1d5d91;padding-bottom:18px}.brand{font-size:23px;font-weight:800;color:#14558a}.muted{color:#64748b;font-size:12px;line-height:1.6}.tag{font-size:22px;font-weight:800;text-align:right}.meta{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:22px 0}.box{background:#f5f8fb;padding:13px;border:1px solid #dbe4ed;border-radius:8px}.label{font-size:11px;color:#64748b;margin-bottom:5px}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{border:1px solid #cbd5e1;padding:11px;text-align:left;font-size:13px}th{background:#edf4fa}.num{text-align:right}.totals{width:300px;margin:16px 0 0 auto}.totals div{display:flex;justify-content:space-between;padding:7px 0}.grand{font-size:18px;font-weight:800;border-top:2px solid #1d5d91;margin-top:5px;padding-top:12px!important}.note{margin-top:26px;padding-top:12px;border-top:1px solid #cbd5e1}.actions{text-align:center;margin:20px}.actions button{padding:11px 18px;background:#14558a;color:#fff;border:0;border-radius:8px;font-size:15px}@media print{body{padding:0}.sheet{border:0;max-width:none}.actions{display:none}}@media(max-width:560px){body{padding:8px}.sheet{padding:14px}.top{flex-direction:column}.tag{text-align:left}.meta{grid-template-columns:1fr}}
      </style></head><body><div class="sheet"><div class="top"><div><div class="brand">${escapeInvoiceText(businessProfile.name || "NIRANJAN SUPER AI")}</div><div class="muted">${escapeInvoiceText(businessProfile.address || "व्यवसायाचा पत्ता भरणे बाकी")}<br>${businessProfile.phone ? "मोबाईल: " + escapeInvoiceText(businessProfile.phone) + "<br>" : ""}${businessProfile.gstin ? "GSTIN: " + escapeInvoiceText(businessProfile.gstin) : "GSTIN भरणे बाकी"}</div></div><div class="tag">खरेदी बिल<br><span class="muted">PURCHASE RECORD DRAFT</span></div></div><div class="meta"><div class="box"><div class="label">पुरवठादाराचे नाव</div><strong>${escapeInvoiceText(row.party)}</strong><div class="muted">${row.partyGSTIN ? "GSTIN: " + escapeInvoiceText(row.partyGSTIN) + "<br>" : ""}${row.placeOfSupply ? "पुरवठ्याचे ठिकाण: " + escapeInvoiceText(row.placeOfSupply) : ""}</div></div><div class="box"><div class="label">बिल क्रमांक / दिनांक</div><strong>${escapeInvoiceText(invoiceNo)}</strong><div class="muted">${escapeInvoiceText(row.date || "")}</div></div></div><table><thead><tr><th>वस्तू / सेवा</th><th>HSN/SAC</th><th class="num">प्रमाण</th><th>युनिट</th><th class="num">दर</th><th class="num">GST दर</th><th class="num">एकूण</th></tr></thead><tbody><tr><td>${escapeInvoiceText(row.item)}</td><td>${escapeInvoiceText(row.hsn || "")}</td><td class="num">${escapeInvoiceText(row.quantity)}</td><td>${escapeInvoiceText(row.unit || "")}</td><td class="num">${money(row.rate)}</td><td class="num">${escapeInvoiceText(row.gstRate)}%</td><td class="num">${money(row.total)}</td></tr></tbody></table><div class="totals"><div><span>करपात्र रक्कम</span><strong>${money(row.taxable)}</strong></div><div><span>CGST</span><strong>${money(row.cgst)}</strong></div><div><span>SGST</span><strong>${money(row.sgst)}</strong></div><div><span>IGST</span><strong>${money(row.igst)}</strong></div><div class="grand"><span>एकूण खरेदी</span><span>${money(row.total)}</span></div></div><div class="note muted">टीप: हा अंतर्गत खरेदी नोंदीचा मसुदा आहे; पुरवठादाराच्या मूळ बिलाची जागा घेत नाही. मूळ बिलावरील GSTIN, HSN/SAC, कर विभागणी आणि इतर तपशील स्वतंत्रपणे तपासा.</div></div><div class="actions"><button onclick="window.print()">Print / Save as PDF</button></div><script>window.onload=()=>setTimeout(()=>window.print(),300)</script></body></html>`);
    popup.document.close();
    setNotice("खरेदी बिल उघडले आहे. Print पर्यायात Save as PDF निवडा.");
  }

  const purchaseGST = purchaseRows.reduce((sum, row) => sum + Number(row.gst || 0), 0);
  const monthTransactions = transactions.filter(row => String(row.date || "").slice(0, 7) === reportMonth);
  const monthSales = monthTransactions.filter(row => row.type === "विक्री");
  const monthPurchases = monthTransactions.filter(row => row.type === "खरेदी");
  const monthSalesTaxable = monthSales.reduce((sum, row) => sum + Number(row.taxable || 0), 0);
  const monthPurchaseTaxable = monthPurchases.reduce((sum, row) => sum + Number(row.taxable || 0), 0);
  const monthSalesGST = monthSales.reduce((sum, row) => sum + Number(row.gst || 0), 0);
  const monthPurchaseGST = monthPurchases.reduce((sum, row) => sum + Number(row.gst || 0), 0);
  const splitGST = rows => rows.reduce((sum, row) => ({ cgst: sum.cgst + (row.taxType === "CGST+SGST" ? Number(row.gst || 0) / 2 : 0), sgst: sum.sgst + (row.taxType === "CGST+SGST" ? Number(row.gst || 0) / 2 : 0), igst: sum.igst + (row.taxType === "IGST" ? Number(row.gst || 0) : 0), unclassified: sum.unclassified + (!row.taxType ? Number(row.gst || 0) : 0) }), { cgst: 0, sgst: 0, igst: 0, unclassified: 0 });
  const monthSalesGSTSplit = splitGST(monthSales);
  const monthPurchaseGSTSplit = splitGST(monthPurchases);
  const monthExpenseRows = expenses.filter(row => String(row.date || "").slice(0, 7) === reportMonth);
  const monthExpenseTotal = monthExpenseRows.reduce((sum, row) => sum + Number(row.amount || 0), 0);
  const monthProfitEstimate = monthSalesTaxable - monthPurchaseTaxable - monthExpenseTotal;
  const monthExpensePayments = payments.filter(row => String(row.date || "").slice(0, 7) === reportMonth && row.type === "पुरवठादाराला दिले").reduce((sum, row) => sum + Number(row.amount || 0), 0);
  function saveExpense(e) {
    e.preventDefault();
    if (!expenseName.trim() || !(Number(expenseAmount) > 0)) {
      setNotice("खर्चाचे नाव आणि शून्यापेक्षा जास्त रक्कम भरा.");
      return;
    }
    const record = { id: Date.now(), name: expenseName.trim(), category: expenseCategory, amount: Number(expenseAmount), date: expenseDate, note: expenseNote.trim() };
    setExpenses(prev => [record, ...prev]);
    setExpenseName(""); setExpenseAmount(""); setExpenseNote("");
    setNotice("खर्चाची नोंद जतन झाली.");
  }
  function deleteExpense(id) {
    if (window.confirm("हा खर्च हटवायचा आहे का?")) setExpenses(prev => prev.filter(row => row.id !== id));
  }
  function exportFullBackup() {
    const backup = { app: "NIRANJAN SUPER AI", version: 4, exportedAt: new Date().toISOString(), transactions, payments, expenses, accounts, contacts, openingStocks, businessProfile };
    const blob = new Blob(["\uFEFF" + JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "niranjan-super-ai-backup.json"; link.click();
    URL.revokeObjectURL(url);
    setNotice("पूर्ण बॅकअप डाउनलोड सुरू झाला. फाइल सुरक्षित ठेवा.");
  }
  async function importFullBackup(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const backup = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
      if (backup?.app !== "NIRANJAN SUPER AI" || !Array.isArray(backup.transactions) || !Array.isArray(backup.payments) || !Array.isArray(backup.expenses) || (backup.accounts !== undefined && !Array.isArray(backup.accounts)) || (backup.contacts !== undefined && !Array.isArray(backup.contacts)) || (backup.openingStocks !== undefined && !Array.isArray(backup.openingStocks)) || (backup.businessProfile !== undefined && (typeof backup.businessProfile !== "object" || Array.isArray(backup.businessProfile)))) {
        throw new Error("ही NIRANJAN SUPER AI ची योग्य बॅकअप फाइल नाही.");
      }
      if (!window.confirm("बॅकअपमधील नोंदी सध्याच्या नोंदींच्या जागी आणायच्या आहेत का? आधीचा डेटा बदलला जाईल.")) return;
      setTransactions(backup.transactions);
      setPayments(backup.payments);
      setExpenses(backup.expenses);
      setAccounts(backup.accounts || []);
      setContacts(backup.contacts || []);
      setOpeningStocks(backup.openingStocks || []);
      setBusinessProfile(backup.businessProfile || {});
      setNotice("बॅकअपमधील सर्व नोंदी आणि व्यवसाय माहिती परत आणली.");
    } catch (error) {
      setNotice(error.message || "बॅकअप फाइल वाचता आली नाही.");
    } finally {
      event.target.value = "";
    }
  }

  function saveAccount(e) {
    e.preventDefault();
    if (!accountName.trim() || accounts.some(a => a.name.toLowerCase() === accountName.trim().toLowerCase())) {
      setNotice("खात्याचे नाव भरा. हे नाव आधीपासून असल्यास वेगळे नाव द्या.");
      return;
    }
    setAccounts(prev => [...prev, { id: Date.now(), name: accountName.trim(), type: accountType, opening: Number(accountOpening) || 0 }]);
    setAccountName(""); setAccountOpening("0");
    setNotice("खाते जतन झाले.");
  }
  function saveContact(e) {
    e.preventDefault();
    if (!contactName.trim()) { setNotice("ग्राहक / पुरवठादाराचे नाव भरा."); return; }
    setContacts(prev => [{ id: Date.now(), name: contactName.trim(), type: contactType, phone: contactPhone.trim(), address: contactAddress.trim(), gstin: contactGstin.trim().toUpperCase(), state: contactState.trim() }, ...prev.filter(c => c.name.toLowerCase() !== contactName.trim().toLowerCase())]);
    setContactName(""); setContactPhone(""); setContactAddress(""); setContactGstin(""); setContactState("");
    setNotice("ग्राहक / पुरवठादार माहिती जतन झाली.");
  }
  function deleteAccount(id) { if (window.confirm("हे खाते हटवायचे आहे का? जुन्या पेमेंट नोंदी कायम राहतील.")) setAccounts(prev => prev.filter(a => a.id !== id)); }
  function deleteContact(id) { if (window.confirm("ही पार्टी माहिती हटवायची आहे का?")) setContacts(prev => prev.filter(c => c.id !== id)); }

  function savePayment(e) {
    e.preventDefault();
    if (!paymentParty.trim() || !(Number(paymentAmount) > 0)) {
      setNotice("पार्टीचे नाव आणि शून्यापेक्षा जास्त पेमेंट रक्कम भरा.");
      return;
    }
    const record = { id: Date.now(), party: paymentParty.trim(), type: paymentType, amount: Number(paymentAmount), mode: paymentMode, account: paymentMode === "Cash" ? "Cash" : (paymentAccount || "Unassigned"), date: paymentDate, note: paymentNote.trim() };
    setPayments(prev => [record, ...prev]);
    setPaymentAmount(""); setPaymentNote("");
    setNotice("पेमेंट नोंद जतन झाली. डेटा याच ब्राउझरमध्ये साठवला आहे.");
  }
  function deletePayment(id) {
    if (window.confirm("ही पेमेंट नोंद हटवायची आहे का?")) setPayments(prev => prev.filter(row => row.id !== id));
  }
  const paymentTotals = payments.reduce((groups, row) => {
    const key = String(row.party || "").trim().toLocaleLowerCase();
    if (!groups[key]) groups[key] = { received: 0, paid: 0 };
    if (row.type === "ग्राहकाकडून मिळाले") groups[key].received += Number(row.amount || 0);
    if (row.type === "पुरवठादाराला दिले") groups[key].paid += Number(row.amount || 0);
    return groups;
  }, {});
  const partyLedger = Object.values(transactions.reduce((groups, row) => {
    const key = String(row.party || "").trim().toLocaleLowerCase();
    if (!groups[key]) groups[key] = { name: String(row.party || "").trim(), sales: 0, purchases: 0, salesCount: 0, purchaseCount: 0, lastDate: row.date || "" };
    if (row.type === "विक्री") { groups[key].sales += Number(row.total || 0); groups[key].salesCount += 1; }
    if (row.type === "खरेदी") { groups[key].purchases += Number(row.total || 0); groups[key].purchaseCount += 1; }
    if ((row.date || "") > groups[key].lastDate) groups[key].lastDate = row.date;
    return groups;
  }, {})).map(row => {
    const paid = paymentTotals[row.name.toLocaleLowerCase()] || { received: 0, paid: 0 };
    return { ...row, received: paid.received, paid: paid.paid, receivable: row.sales - paid.received, payable: row.purchases - paid.paid };
  }).sort((a, b) => a.name.localeCompare(b.name, "mr"));

  const stockLedger = Object.values(transactions.reduce((groups, row) => {
    const key = String(row.item || "").trim().toLocaleLowerCase();
    if (!key) return groups;
    if (!groups[key]) groups[key] = { item: String(row.item).trim(), hsn: row.hsn || "", unit: row.unit || "नग", opening: 0, purchased: 0, sold: 0 };
    if (row.type === "खरेदी") groups[key].purchased += Number(row.quantity || 0);
    if (row.type === "विक्री") groups[key].sold += Number(row.quantity || 0);
    return groups;
  }, openingStocks.reduce((groups, row) => {
    const key = String(row.item || "").trim().toLocaleLowerCase();
    if (!key) return groups;
    groups[key] = { item: String(row.item).trim(), hsn: row.hsn || "", unit: row.unit || "नग", opening: Number(row.quantity || 0), purchased: 0, sold: 0 };
    return groups;
  }, {}))).map(row => ({ ...row, stock: Number(row.opening || 0) + row.purchased - row.sold }))
    .sort((a, b) => a.item.localeCompare(b.item, "mr"));

  function saveOpeningStock(e) {
    e.preventDefault();
    if (!openingItem.trim() || !Number.isFinite(Number(openingQuantity)) || Number(openingQuantity) < 0) {
      setNotice("वस्तूचे नाव आणि शून्य किंवा त्यापेक्षा जास्त सुरुवातीचे प्रमाण भरा.");
      return;
    }
    const key = openingItem.trim().toLocaleLowerCase();
    setOpeningStocks(prev => [...prev.filter(row => String(row.item).trim().toLocaleLowerCase() !== key), { id: Date.now(), item: openingItem.trim(), quantity: Number(openingQuantity), unit: openingUnit, hsn: openingHsn.trim() }]);
    setOpeningItem(""); setOpeningQuantity("0"); setOpeningHsn("");
    setNotice("सुरुवातीचा स्टॉक जतन झाला.");
  }
  function deleteOpeningStock(id) {
    if (window.confirm("ही सुरुवातीच्या स्टॉकची नोंद हटवायची आहे का?")) setOpeningStocks(prev => prev.filter(row => row.id !== id));
  }

  function exportMonthlyReport() {
    const rows = [
      ["महिना", reportMonth],
      ["विक्री करपात्र रक्कम", monthSalesTaxable],
      ["खरेदी करपात्र रक्कम", monthPurchaseTaxable],
      ["इतर खर्च", monthExpenseTotal],
      ["नफा / तोटा अंदाज", monthProfitEstimate],
      ["विक्री GST", monthSalesGST],
      ["खरेदी GST", monthPurchaseGST],
      ["विक्री CGST", monthSalesGSTSplit.cgst], ["विक्री SGST", monthSalesGSTSplit.sgst], ["विक्री IGST", monthSalesGSTSplit.igst], ["विभागणी नसलेला जुना विक्री GST", monthSalesGSTSplit.unclassified],
      ["खरेदी CGST", monthPurchaseGSTSplit.cgst], ["खरेदी SGST", monthPurchaseGSTSplit.sgst], ["खरेदी IGST", monthPurchaseGSTSplit.igst], ["विभागणी नसलेला जुना खरेदी GST", monthPurchaseGSTSplit.unclassified],
      ["GST फरक (अंदाजे)", monthSalesGST - monthPurchaseGST]
    ];
    const csv = rows.map(line => line.map(value => '"' + String(value ?? "").replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "niranjan-monthly-report-" + reportMonth + ".csv"; link.click();
    URL.revokeObjectURL(url);
    setNotice("महिन्याचा रिपोर्ट डाउनलोड सुरू झाला.");
  }

  function exportExpensesReport() {
    if (!expenses.length) { setNotice("डाउनलोड करण्यासाठी खर्च नोंदी नाहीत."); return; }
    const columns = ["दिनांक", "खर्चाचे नाव", "प्रकार", "रक्कम", "नोंद"];
    const rows = expenses.map(row => [row.date, row.name, row.category, row.amount, row.note]);
    const csv = [columns, ...rows].map(line => line.map(value => '"' + String(value ?? "").replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "niranjan-other-expenses.csv"; link.click();
    URL.revokeObjectURL(url);
    setNotice("इतर खर्च रिपोर्ट डाउनलोड सुरू झाला.");
  }

  function exportTransactions() {
    if (!transactions.length) {
      setNotice("डाउनलोड करण्यासाठी अजून नोंदी नाहीत.");
      return;
    }
    const columns = ["प्रकार", "दिनांक", "पार्टी", "पार्टी GSTIN", "पुरवठ्याचे ठिकाण", "बिल क्रमांक", "वस्तू", "HSN/SAC", "प्रमाण", "युनिट", "दर", "GST दर", "कर प्रकार", "करपात्र रक्कम", "GST रक्कम", "CGST", "SGST", "IGST", "एकूण"];
    const rows = transactions.map(row => [row.type, row.date, row.party, row.partyGSTIN, row.placeOfSupply, row.invoice, row.item, row.hsn, row.quantity, row.unit, row.rate, row.gstRate + "%", row.taxType, row.taxable, row.gst, row.cgst, row.sgst, row.igst, row.total]);
    const csv = [columns, ...rows].map(line => line.map(value => '"' + String(value ?? "").replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "niranjan-sale-purchase-report.csv";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("रिपोर्ट डाउनलोड सुरू झाली.");
  }

  function exportPurchaseReport() {
    if (!purchaseRows.length) {
      setNotice("खर्च रिपोर्ट डाउनलोड करण्यासाठी अजून खरेदीच्या नोंदी नाहीत.");
      return;
    }
    const columns = ["दिनांक", "पुरवठादार", "बिल क्रमांक", "वस्तू / सेवा", "प्रमाण", "दर", "GST दर", "करपात्र रक्कम", "GST रक्कम", "एकूण खरेदी"];
    const rows = purchaseRows.map(row => [row.date, row.party, row.invoice, row.item, row.quantity, row.rate, row.gstRate + "%", row.taxable, row.gst, row.total]);
    const csv = [columns, ...rows].map(line => line.map(value => '"' + String(value ?? "").replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "niranjan-purchase-expense-report.csv";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("खरेदी / खर्च रिपोर्ट डाउनलोड सुरू झाली.");
  }

  function generateFreeLogo(e) {
    e.preventDefault();
    const name = logoName.trim().slice(0, 36);
    if (!name) { setNotice("कृपया लोगोचे नाव लिहा."); return; }
    const safe = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[ch]));
    const initials = safe(name.split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase());
    const label = safe(name);
    const color = /^#[0-9a-fA-F]{6}$/.test(logoColor) ? logoColor : "#1689e8";
    let mark = "";
    if (logoStyle === "गोल") mark = '<circle cx="120" cy="105" r="62" fill="' + color + '"/><circle cx="120" cy="105" r="49" fill="none" stroke="#ffffff" stroke-width="3" opacity=".8"/><text x="120" y="119" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#ffffff">' + initials + '</text>';
    else if (logoStyle === "शील्ड") mark = '<path d="M120 35 L178 58 L170 125 Q155 163 120 180 Q85 163 70 125 L62 58 Z" fill="' + color + '"/><text x="120" y="119" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#ffffff">' + initials + '</text>';
    else mark = '<rect x="58" y="48" width="124" height="114" rx="24" fill="' + color + '"/><text x="120" y="119" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#ffffff">' + initials + '</text>';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420"><rect width="640" height="420" rx="28" fill="#ffffff"/><g transform="translate(200 0)">' + mark + '</g><text x="320" y="265" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#172536">' + label + '</text><path d="M220 290 H420" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/><text x="320" y="330" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" fill="#64748b">YOUR BRAND</text></svg>';
    setLogoSvg(svg);
    setNotice("तुमचा मोफत लोगो तयार झाला. खाली SVG डाउनलोड करा.");
  }

  function handleAdPhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setNotice("कृपया फोटो फाइल निवडा."); return; }
    if (file.size > 8 * 1024 * 1024) { setNotice("फोटो 8 MB पेक्षा लहान निवडा."); return; }
    const reader = new FileReader();
    reader.onload = () => setAdPhoto(String(reader.result || ""));
    reader.onerror = () => setNotice("फोटो वाचता आला नाही. पुन्हा प्रयत्न करा.");
    reader.readAsDataURL(file);
  }

  useEffect(() => {
    const canvas = adCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const palettes = {
      "केशरी": ["#35120c", "#e87519", "#ffd58a"],
      "निळा": ["#071d3b", "#1769aa", "#b8e5ff"],
      "हिरवा": ["#092b20", "#18845b", "#c6f5d7"],
      "जांभळा": ["#21123c", "#7545a8", "#ead4ff"],
      "गुलाबी": ["#3d102b", "#c43d78", "#ffd1e4"]
    };
    const colors = palettes[adTheme] || palettes["केशरी"];
    const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, colors[0]); bg.addColorStop(1, colors[1]);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1350);
    ctx.fillStyle = "rgba(255,255,255,.07)";
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(80 + i * 135, 180 + (i % 3) * 350, 42 + (i % 3) * 18, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = colors[2]; ctx.lineWidth = 5; ctx.strokeRect(34, 34, 1012, 1282);
    ctx.textAlign = "center"; ctx.fillStyle = colors[2];
    ctx.font = "bold 42px Arial, sans-serif"; ctx.fillText((adBrand.trim() || "तुमचा ब्रँड").slice(0, 34), 540, 120, 900);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 76px Arial, sans-serif";
    const headline = adHeadline.trim() || "तुमच्या आवडीचा सुगंध";
    const words = headline.split(/\s+/); const lines = [""];
    words.forEach(word => { const last = lines[lines.length - 1]; if ((last + " " + word).trim().length > 23 && lines.length < 2) lines.push(word); else lines[lines.length - 1] = (last + " " + word).trim(); });
    lines.slice(0, 2).forEach((line, i) => ctx.fillText(line, 540, 235 + i * 88, 940));
    ctx.fillStyle = colors[2]; ctx.font = "36px Arial, sans-serif"; ctx.fillText((adTagline.trim() || "प्रत्येक क्षणाला खास बनवा").slice(0, 58), 540, 430, 900);
    ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(170, 500, 740, 570);
    ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.strokeRect(170, 500, 740, 570);
    const drawBottom = () => {
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 44px Arial, sans-serif"; ctx.fillText("आजच अनुभव घ्या!", 540, 1170, 900);
      ctx.fillStyle = colors[2]; ctx.font = "28px Arial, sans-serif"; ctx.fillText("गुणवत्ता • विश्वास • समाधान", 540, 1230, 900);
    };
    if (adPhoto) {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(690 / img.width, 520 / img.height);
        const w = img.width * scale, h = img.height * scale;
        ctx.drawImage(img, 540 - w / 2, 785 - h / 2, w, h);
        drawBottom();
      };
      img.onerror = () => { ctx.fillStyle = "#fff"; ctx.font = "34px Arial"; ctx.fillText("उत्पादनाचा फोटो पुन्हा अपलोड करा", 540, 790); drawBottom(); };
      img.src = adPhoto;
    } else {
      ctx.fillStyle = colors[2]; ctx.beginPath(); ctx.arc(540, 785, 150, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = colors[0]; ctx.font = "bold 120px Arial"; ctx.fillText("✦", 540, 830);
      ctx.fillStyle = "#fff"; ctx.font = "32px Arial"; ctx.fillText("इथे उत्पादनाचा फोटो जोडा", 540, 1005);
      drawBottom();
    }
  }, [adBrand, adHeadline, adTagline, adTheme, adPhoto]);

  function downloadAdvertisement() {
    const canvas = adCanvasRef.current;
    if (!canvas) { setNotice("आधी जाहिरात तयार करा."); return; }
    const link = document.createElement("a");
    link.download = (adBrand.trim().replace(/[^a-z0-9अ-ह_-]+/gi, "-") || "brand") + "-advertisement.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    setNotice("जाहिरात PNG इमेज डाउनलोड झाली.");
  }

  function downloadFreeLogo() {
    if (!logoSvg) { setNotice("आधी लोगो तयार करा."); return; }
    const blob = new Blob([logoSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = (logoName.trim().replace(/[^a-z0-9अ-ह_-]+/gi, "-") || "niranjan-logo") + ".svg";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("लोगो SVG फाइल डाउनलोड झाली.");
  }

  const visibleAgents = useMemo(() => {
    if (active === "Business") return agents.filter(a => ["GST & Tax", "Sale-Purchase", "Excel Agent", "Letter Agent"].includes(a.name));
    if (active === "Create") return agents.filter(a => !["GST & Tax", "Sale-Purchase"].includes(a.name));
    return agents;
  }, [active]);

  function chooseAgent(agent) {
    setSelectedAgent(agent.name);
    setMessage(agent.prompt);
    setChatHistory([]);
    setReply("");
    setNotice(agent.name + " निवडला आहे. नवीन संभाषण सुरू झाले.");
    document.getElementById("command-box")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function submitCommand(e) {
    e.preventDefault();
    if (!message.trim()) {
      setNotice("कृपया आधी तुमचे काम लिहा.");
      return;
    }
    setLoading(true);
    setReply("");
    setNotice("AI कडून उत्तर घेत आहोत...");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, language, agent: selectedAgent, history: chatHistory })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "AI सेवा सध्या उपलब्ध नाही.");
      const answer = data.reply || "उत्तर मिळाले नाही.";
      setReply(answer);
      setChatHistory(prev => [...prev, { role: "user", text: message.trim() }, { role: "model", text: answer }].slice(-10));
      setNotice("AI उत्तर तयार झाले. GST रिटर्न भरण्यापूर्वी आकडे व माहिती तपासा.");
    } catch (error) {
      setNotice(error.message || "AI जोडणी सध्या उपलब्ध नाही.");
    } finally {
      setLoading(false);
    }
  }

  const fieldStyle = { display: "block", width: "100%", boxSizing: "border-box", marginTop: "6px", padding: "11px", borderRadius: "9px", border: "1px solid #315879", background: "#071b2e", color: "white", fontSize: "14px" };

  const styles = {
    page: { minHeight: "100vh", background: "radial-gradient(circle at 80% 0%, #153a5b 0, #08182a 38%, #06111f 100%)", color: "#f4f8ff", fontFamily: "Arial, sans-serif", padding: "18px", boxSizing: "border-box" },
    wrap: { maxWidth: "1080px", margin: "0 auto" },
    panel: { background: "rgba(17, 42, 67, .88)", border: "1px solid #254766", borderRadius: "18px", padding: "18px", boxShadow: "0 12px 32px rgba(0,0,0,.18)" },
    muted: { color: "#a9bfd4" },
    button: { border: 0, borderRadius: "11px", padding: "12px 16px", color: "white", background: "linear-gradient(135deg,#1689e8,#1765c4)", fontWeight: 700, fontSize: "15px", cursor: "pointer" }
  };

  return (
    <main style={styles.page}>
      <div style={styles.wrap}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap", padding: "8px 2px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "15px", display: "grid", placeItems: "center", background: "linear-gradient(135deg,#1c9cf0,#6558dc)", fontSize: "26px" }}>🧠</div>
            <div><div style={{ color: "#58bdff", fontWeight: 800, letterSpacing: "1px", fontSize: "18px" }}>NIRANJAN SUPER AI</div><div style={{ ...styles.muted, fontSize: "12px", marginTop: "4px" }}>UNIFIED BUSINESS COMMAND CENTER</div></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ color: "#b8d4e8", fontSize: "12px" }}>भाषा</span>
            <select value={language} onChange={e => setLanguage(e.target.value)} style={{ background: "#102c47", color: "white", border: "1px solid #315879", borderRadius: "9px", padding: "9px" }}>
              <option>मराठी</option><option>English</option>
            </select>
          </div>
        </header>

        <section style={{ ...styles.panel, padding: "clamp(18px, 4vw, 30px)", marginBottom: "18px", background: "linear-gradient(120deg,rgba(20,65,100,.96),rgba(19,39,70,.96))" }}>
          <div style={{ color: "#73c9ff", fontSize: "12px", fontWeight: 800, letterSpacing: "1.5px" }}>YOUR AI WORKSPACE</div>
          <h1 style={{ fontSize: "clamp(25px, 5vw, 38px)", margin: "10px 0 8px", lineHeight: 1.15 }}>तुमच्या व्यवसायासाठी एकच AI केंद्र.</h1>
          <p style={{ ...styles.muted, margin: "0 0 20px", lineHeight: 1.6 }}>GST, Sale-Purchase, कागदपत्रे आणि तुमची सर्व डिजिटल कामे एका ठिकाणी व्यवस्थापित करा.</p>
          <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
            <span style={{ background: "#0b2943", border: "1px solid #315a7b", borderRadius: "30px", padding: "7px 11px", fontSize: "12px" }}>✦ 12 AI विभाग</span>
            <span style={{ background: "#0b2943", border: "1px solid #315a7b", borderRadius: "30px", padding: "7px 11px", fontSize: "12px" }}>✦ मराठी सपोर्ट</span>
            <span style={{ background: "#0b2943", border: "1px solid #315a7b", borderRadius: "30px", padding: "7px 11px", fontSize: "12px" }}>✦ एकत्रित डॅशबोर्ड</span>
          </div>
        </section>

        <section id="command-box" style={{ ...styles.panel, marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <div><h2 style={{ margin: "0 0 5px", fontSize: "20px" }}>💬 Master AI Assistant</h2><div style={{ ...styles.muted, fontSize: "13px" }}>तुमचे काम साध्या भाषेत लिहा किंवा खालील Agent निवडा. सध्या निवड: <strong style={{ color: "#73c9ff" }}>{selectedAgent}</strong></div></div>
            <span style={{ color: "#ffd78a", background: "#49391d", borderRadius: "20px", padding: "6px 10px", fontSize: "11px" }}>AI जोडलेले</span>
          </div>
          <form onSubmit={submitCommand}>
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="उदा. ऑक्टोबर महिन्याचा GST हिशोब तयार करायचा आहे..." rows={4} style={{ width: "100%", boxSizing: "border-box", marginTop: "16px", padding: "14px", borderRadius: "12px", border: "1px solid #315879", background: "#071b2e", color: "white", fontSize: "15px", resize: "vertical", outline: "none" }} />
            <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", marginTop: "11px" }}>
              <button type="submit" disabled={loading} style={{ ...styles.button, opacity: loading ? 0.65 : 1 }}>{loading ? "उत्तर येत आहे..." : "➤ काम सुरू करा"}</button>
              <button type="button" onClick={() => { setMessage(""); setNotice(""); setReply(""); setChatHistory([]); setSelectedAgent("सर्वसाधारण सहाय्यक"); }} style={{ ...styles.button, background: "#25435e" }}>Clear</button>
            </div>
          </form>
          {notice && <div role="status" style={{ marginTop: "12px", padding: "11px 13px", borderRadius: "10px", background: "#0a263d", border: "1px solid #315879", color: "#c5e5ff", fontSize: "13px", lineHeight: 1.5 }}>{notice}</div>}
          {reply && <div style={{ marginTop: "14px", padding: "15px", borderRadius: "12px", background: "#071b2e", border: "1px solid #3b7094", color: "#f1f7ff", fontSize: "14px", lineHeight: 1.7, whiteSpace: "pre-wrap" }}><strong style={{ display: "block", color: "#73c9ff", marginBottom: "8px" }}>🤖 NIRANJAN SUPER AI चे उत्तर</strong>{reply}</div>}
        </section>


        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>📒 Sale-Purchase आणि Accounting</h2>
          <p style={{ ...styles.muted, fontSize: "13px", margin: "0 0 14px" }}>विक्री किंवा खरेदीची नोंद करा. रक्कम आणि GST आपोआप मोजले जातील.</p>
          <form onSubmit={saveTransaction}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
              {["विक्री", "खरेदी"].map(type => <button key={type} type="button" onClick={() => setEntryType(type)} style={{ ...styles.button, flex: 1, background: entryType === type ? "#176fc0" : "#25435e" }}>{type}</button>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "10px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>पार्टीचे नाव<input required list="niranjan-contact-options" value={party} onChange={e => handlePartyChange(e.target.value)} placeholder="ग्राहक / पुरवठादार" style={fieldStyle} /><datalist id="niranjan-contact-options">{contacts.map(c => <option key={c.id} value={c.name} />)}</datalist></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>बिल क्रमांक<input value={invoice} onChange={e => setInvoice(e.target.value)} placeholder="ऐच्छिक" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>दिनांक<input required type="date" value={entryDate} onChange={e => setEntryDate(e.target.value)} style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>वस्तू / सेवा<input required value={item} onChange={e => setItem(e.target.value)} placeholder="वस्तूचे नाव" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>HSN / SAC<input value={hsnCode} onChange={e => setHsnCode(e.target.value)} placeholder="ऐच्छिक कोड" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>ग्राहक / पुरवठादार GSTIN<input value={partyGSTIN} onChange={e => setPartyGSTIN(e.target.value)} placeholder="ऐच्छिक" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>पुरवठ्याचे राज्य<input value={placeOfSupply} onChange={e => setPlaceOfSupply(e.target.value)} placeholder="उदा. Maharashtra" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>प्रमाण<input required type="number" min="0.001" step="0.001" value={quantity} onChange={e => setQuantity(e.target.value)} style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>युनिट<select value={unitName} onChange={e => setUnitName(e.target.value)} style={fieldStyle}><option>नग</option><option>किलो</option><option>ग्रॅम</option><option>लिटर</option><option>मीटर</option><option>डझन</option><option>बॉक्स</option><option>सेवा</option><option>इतर</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>दर (₹)<input required type="number" min="0" step="0.01" value={rate} onChange={e => setRate(e.target.value)} placeholder="उदा. 100" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>GST दर<select value={gstRate} onChange={e => setGstRate(e.target.value)} style={fieldStyle}><option value="0">0%</option><option value="5">5%</option><option value="12">12%</option><option value="18">18%</option><option value="28">28%</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>GST विभागणी<select value={taxType} onChange={e => setTaxType(e.target.value)} style={fieldStyle}><option value="CGST+SGST">CGST + SGST</option><option value="IGST">IGST</option></select></label>
            </div>
            <div style={{ background: "#081f34", border: "1px solid #315879", borderRadius: "12px", padding: "13px", marginTop: "13px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
              <span>करपात्र: ₹{taxableAmount.toFixed(2)}</span><span>GST: ₹{gstAmount.toFixed(2)}</span><span>{taxType === "IGST" ? "IGST" : "CGST + SGST"}: ₹{gstAmount.toFixed(2)}</span><strong>एकूण: ₹{grandTotal.toFixed(2)}</strong>
            </div>
            <button type="submit" style={{ ...styles.button, marginTop: "12px", width: "100%" }}>＋ नोंद जतन करा</button>
          </form>
          <div style={{ marginTop: "18px" }}><h3 style={{ fontSize: "16px" }}>अलीकडील नोंदी ({transactions.length})</h3>
            {transactions.length === 0 ? <p style={styles.muted}>अजून नोंदी नाहीत. पहिली विक्री किंवा खरेदी नोंदवा.</p> : transactions.slice(0, 30).map(row => <div key={row.id} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "10px", padding: "11px", marginTop: "8px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}><div><strong>{row.type} · {row.party}</strong><div style={{ ...styles.muted, fontSize: "12px" }}>{row.date} · {row.item} · प्रमाण {row.quantity}{row.invoice ? " · बिल " + row.invoice : ""}</div></div><div><strong>₹{Number(row.total).toFixed(2)}</strong> <button type="button" onClick={() => deleteTransaction(row.id)} style={{ background: "#482b34", color: "#ffd8dc", border: "1px solid #74454b", borderRadius: "7px", padding: "6px" }}>हटवा</button></div></div>)}
          </div>
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "12px" }}>महत्त्वाचे: या पहिल्या टप्प्यात नोंदी फक्त याच मोबाईलच्या या ब्राउझरमध्ये साठवल्या जातात. ब्राउझरचा डेटा साफ केल्यास नोंदी नष्ट होऊ शकतात. क्लाउड बॅकअप, स्टॉक, पार्टी लेजर आणि GST रिपोर्ट पुढे जोडायचे आहेत.</p>
        </section>
        <section style={{ ...styles.panel, marginBottom: "24px" }}>
        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>🧾 PDF विक्री बिल तयार करा</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 14px" }}>जतन केलेल्या विक्री नोंदीमधून बिलाचा मसुदा तयार करा आणि Print मधून Save as PDF निवडा.</p>
          {salesRows.length === 0 ? <p style={styles.muted}>PDF बिल तयार करण्यासाठी आधी Sale-Purchase विभागात विक्रीची नोंद जतन करा.</p> : <>
            <label style={{ color: "#b8d4e8", fontSize: "12px" }}>विक्रीची नोंद निवडा<select value={selectedInvoice ? String(selectedInvoice.id) : ""} onChange={e => setSelectedInvoiceId(e.target.value)} style={fieldStyle}>{salesRows.map(row => <option key={row.id} value={String(row.id)}>{row.invoice || ("SALE-" + String(row.id).slice(-6))} · {row.party} · ₹{Number(row.total).toFixed(2)} · {row.date}</option>)}</select></label>
            {selectedInvoice && <div style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "12px", padding: "13px", marginTop: "12px" }}><strong>{selectedInvoice.party}</strong><div style={{ ...styles.muted, fontSize: "12px", marginTop: "5px" }}>{selectedInvoice.item} · प्रमाण {selectedInvoice.quantity} · GST {selectedInvoice.gstRate}%</div><div style={{ fontSize: "18px", fontWeight: 800, marginTop: "8px" }}>एकूण: ₹{Number(selectedInvoice.total).toFixed(2)}</div></div>}
            <button type="button" onClick={printInvoice} style={{ ...styles.button, width: "100%", marginTop: "12px" }}>⬇️ बिल Print / Save as PDF</button>
          </>}
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "12px" }}>महत्त्वाचे: हे प्राथमिक बिल मसुदा आहे; विक्रेत्याचे कायदेशीर नाव, पत्ता, GSTIN, HSN/SAC आणि योग्य CGST/SGST/IGST तपशील भरल्याशिवाय अधिकृत GST Tax Invoice म्हणून वापरू नका. PDF तयार करण्यासाठी मोबाईलच्या Print मेनूमध्ये Save as PDF निवडा.</p>
        </section>

          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>🧾 PDF खरेदी बिल तयार करा</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 14px" }}>जतन केलेल्या खरेदी नोंदीमधून अंतर्गत खरेदी बिलाचा मसुदा Print / Save as PDF करा.</p>
          {purchaseRows.length === 0 ? <p style={styles.muted}>PDF खरेदी बिलासाठी आधी Sale-Purchase विभागात खरेदीची नोंद जतन करा.</p> : <>
            <label style={{ color: "#b8d4e8", fontSize: "12px" }}>खरेदीची नोंद निवडा<select value={selectedPurchaseInvoice ? String(selectedPurchaseInvoice.id) : ""} onChange={e => setSelectedPurchaseInvoiceId(e.target.value)} style={fieldStyle}>{purchaseRows.map(row => <option key={row.id} value={String(row.id)}>{row.invoice || ("PUR-" + String(row.id).slice(-6))} · {row.party} · ₹{Number(row.total).toFixed(2)} · {row.date}</option>)}</select></label>
            {selectedPurchaseInvoice && <div style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "12px", padding: "13px", marginTop: "12px" }}><strong>{selectedPurchaseInvoice.party}</strong><div style={{ ...styles.muted, fontSize: "12px", marginTop: "5px" }}>{selectedPurchaseInvoice.item} · प्रमाण {selectedPurchaseInvoice.quantity} · GST {selectedPurchaseInvoice.gstRate}%</div><div style={{ fontSize: "18px", fontWeight: 800, marginTop: "8px" }}>एकूण: ₹{Number(selectedPurchaseInvoice.total).toFixed(2)}</div></div>}
            <button type="button" onClick={printPurchaseInvoice} style={{ ...styles.button, width: "100%", marginTop: "12px" }}>⬇️ खरेदी बिल Print / Save as PDF</button>
          </>}
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "12px" }}>टीप: हा अंतर्गत नोंदीचा मसुदा आहे; पुरवठादाराच्या मूळ बिलाची जागा घेत नाही. मूळ बिल जतन करा आणि GST तपशील तपासा.</p>

          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>👥 ग्राहक आणि पुरवठादार खाते (Party Ledger)</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 14px" }}>प्रत्येक पार्टीच्या नावानुसार विक्री आणि खरेदीचे एकत्रित व्यवहार येथे दिसतील.</p>
          {partyLedger.length === 0 ? <p style={styles.muted}>खाते तयार होण्यासाठी आधी विक्री किंवा खरेदीची नोंद जतन करा.</p> : <div style={{ display: "grid", gap: "10px" }}>
            {partyLedger.map(row => <div key={row.name.toLocaleLowerCase()} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "12px", padding: "13px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <strong style={{ fontSize: "15px" }}>{row.name}</strong>
                <span style={{ color: "#8fb9d8", fontSize: "11px" }}>शेवटचा व्यवहार: {row.lastDate || "—"}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: "8px", marginTop: "11px" }}>
                <div><div style={{ ...styles.muted, fontSize: "11px" }}>विक्री ({row.salesCount})</div><strong>₹{row.sales.toFixed(2)}</strong></div>
                <div><div style={{ ...styles.muted, fontSize: "11px" }}>खरेदी ({row.purchaseCount})</div><strong>₹{row.purchases.toFixed(2)}</strong></div>
                <div><div style={{ ...styles.muted, fontSize: "11px" }}>ग्राहकाकडून बाकी</div><strong style={{ color: row.receivable > 0 ? "#ffd18b" : "#83d9ad" }}>₹{row.receivable.toFixed(2)}</strong></div><div><div style={{ ...styles.muted, fontSize: "11px" }}>पुरवठादाराला बाकी</div><strong style={{ color: row.payable > 0 ? "#ffd18b" : "#83d9ad" }}>₹{row.payable.toFixed(2)}</strong></div><div><div style={{ ...styles.muted, fontSize: "11px" }}>मिळाले / दिले</div><strong>₹{row.received.toFixed(2)} / ₹{row.paid.toFixed(2)}</strong></div>
              </div>
            </div>)}
          </div>}
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "12px" }}>टीप: ग्राहकाकडून बाकी = विक्री − मिळालेले पैसे; पुरवठादाराला बाकी = खरेदी − दिलेले पैसे. पेमेंटमध्ये पार्टीचे नाव तंतोतंत जुळवा. ही प्राथमिक गणना आहे; बिलनिहाय जुळवणी नाही. डेटा या ब्राउझरमध्येच साठवला आहे.</p>
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>💳 Payment Management (पैसे मिळाले / दिले)</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 14px" }}>ग्राहकाकडून आलेले आणि पुरवठादाराला दिलेले पैसे स्वतंत्रपणे नोंदवा.</p>
          <form onSubmit={savePayment}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "10px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>पार्टीचे नाव<input required list="niranjan-party-options" value={paymentParty} onChange={e => setPaymentParty(e.target.value)} placeholder="ग्राहक / पुरवठादार" style={fieldStyle} /><datalist id="niranjan-party-options">{[...new Set([...partyLedger.map(row => row.name), ...contacts.map(c => c.name)])].map(name => <option key={name} value={name} />)}</datalist></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>पेमेंट प्रकार<select value={paymentType} onChange={e => setPaymentType(e.target.value)} style={fieldStyle}><option>ग्राहकाकडून मिळाले</option><option>पुरवठादाराला दिले</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>रक्कम (₹)<input required type="number" min="0.01" step="0.01" value={paymentAmount} onChange={e => setPaymentAmount(e.target.value)} placeholder="उदा. 500" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>पेमेंट पद्धत<select value={paymentMode} onChange={e => setPaymentMode(e.target.value)} style={fieldStyle}><option>Cash</option><option>UPI</option><option>Bank Transfer</option><option>Cheque</option><option>Other</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>खाते<select value={paymentAccount} onChange={e => setPaymentAccount(e.target.value)} style={fieldStyle}><option>Cash</option>{accounts.map(a => <option key={a.id}>{a.name}</option>)}</select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>दिनांक<input required type="date" value={paymentDate} onChange={e => setPaymentDate(e.target.value)} style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>नोंद (ऐच्छिक)<input value={paymentNote} onChange={e => setPaymentNote(e.target.value)} placeholder="UTR / संदर्भ" style={fieldStyle} /></label>
            </div>
            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: "12px" }}>＋ पेमेंट जतन करा</button>
          </form>
          <div style={{ marginTop: "16px" }}><h3 style={{ fontSize: "16px" }}>अलीकडील पेमेंट ({payments.length})</h3>
            {payments.length === 0 ? <p style={styles.muted}>अजून पेमेंट नोंदी नाहीत.</p> : payments.slice(0, 30).map(row => <div key={row.id} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "10px", padding: "11px", marginTop: "8px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}><div><strong>{row.party} · {row.type}</strong><div style={{ ...styles.muted, fontSize: "12px" }}>{row.date} · {row.mode}{row.note ? " · " + row.note : ""}</div></div><div><strong>₹{Number(row.amount).toFixed(2)}</strong> <button type="button" onClick={() => deletePayment(row.id)} style={{ background: "#482b34", color: "#ffd8dc", border: "1px solid #74454b", borderRadius: "7px", padding: "6px" }}>हटवा</button></div></div>)}
          </div>
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "12px" }}>टीप: पेमेंट नोंदी स्थानिक ब्राउझरमध्ये साठवल्या जातात. एकाच पार्टीचे नाव व्यवहार आणि पेमेंटमध्ये सारखे लिहा. ही प्राथमिक बाकी गणना आहे; बिलनिहाय जुळवणी किंवा बँक पडताळणी नाही.</p>
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>🏦 बँक खाते आणि कॅश बुक</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6 }}>बँक खाते किंवा कॅश खाते जोडा. पेमेंट नोंदवताना खाते निवडा; खालील शिल्लक नोंदवलेल्या व्यवहारांवर आधारित अंदाज आहे.</p>
          <form onSubmit={saveAccount}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "9px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>खात्याचे नाव<input required value={accountName} onChange={e => setAccountName(e.target.value)} placeholder="उदा. SBI चालू खाते" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>खाते प्रकार<select value={accountType} onChange={e => setAccountType(e.target.value)} style={fieldStyle}><option>बँक</option><option>Cash</option><option>UPI</option><option>इतर</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>सुरुवातीची शिल्लक (₹)<input type="number" step="0.01" value={accountOpening} onChange={e => setAccountOpening(e.target.value)} style={fieldStyle} /></label>
            </div>
            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: "10px" }}>＋ खाते जोडा</button>
          </form>
          <div style={{ display: "grid", gap: "8px", marginTop: "12px" }}>
            {accounts.map(a => {
              const incoming = payments.filter(p => p.account === a.name && p.type === "ग्राहकाकडून मिळाले").reduce((n,p) => n + Number(p.amount || 0), 0);
              const outgoing = payments.filter(p => p.account === a.name && p.type === "पुरवठादाराला दिले").reduce((n,p) => n + Number(p.amount || 0), 0);
              return <div key={a.id} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "10px", padding: "11px", display: "flex", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}><div><strong>{a.name} · {a.type}</strong><div style={{ ...styles.muted, fontSize: "11px" }}>सुरुवात ₹{Number(a.opening || 0).toFixed(2)} · जमा ₹{incoming.toFixed(2)} · खर्च ₹{outgoing.toFixed(2)}</div></div><div><strong>₹{(Number(a.opening || 0) + incoming - outgoing).toFixed(2)}</strong> <button type="button" onClick={() => deleteAccount(a.id)} style={{ background: "#482b34", color: "#ffd8dc", border: "1px solid #74454b", borderRadius: "7px", padding: "6px" }}>हटवा</button></div></div>;
            })}
          </div>
          <p style={{ ...styles.muted, fontSize: "11px", marginTop: "10px" }}>टीप: हे बँकेशी थेट जोडलेले नाही. फक्त तुम्ही नोंदवलेल्या पेमेंटचा अंदाज; बँक स्टेटमेंट / reconciliation नाही.</p>
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>🏢 व्यवसायाची माहिती (बिलासाठी)</h2>
          <p style={{ ...styles.muted, fontSize: "12px", lineHeight: 1.5 }}>ही माहिती तुमच्या मोबाईलमध्ये जतन होईल आणि PDF मसुद्यात दिसेल. अधिकृत बिलापूर्वी तपशील तपासा.</p>
          <form onSubmit={saveBusinessProfile}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "9px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>व्यवसायाचे कायदेशीर नाव<input value={businessProfile.name || ""} onChange={e => setBusinessProfile(p => ({ ...p, name: e.target.value }))} placeholder="व्यवसायाचे नाव" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>GSTIN<input value={businessProfile.gstin || ""} onChange={e => setBusinessProfile(p => ({ ...p, gstin: e.target.value.toUpperCase() }))} placeholder="GSTIN" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>मोबाईल<input value={businessProfile.phone || ""} onChange={e => setBusinessProfile(p => ({ ...p, phone: e.target.value }))} placeholder="मोबाईल नंबर" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>राज्य<input value={businessProfile.state || ""} onChange={e => setBusinessProfile(p => ({ ...p, state: e.target.value }))} placeholder="उदा. Maharashtra" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px", gridColumn: "1 / -1" }}>पूर्ण पत्ता<input value={businessProfile.address || ""} onChange={e => setBusinessProfile(p => ({ ...p, address: e.target.value }))} placeholder="दुकान / व्यवसायाचा पूर्ण पत्ता" style={fieldStyle} /></label>
            </div>
            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: "10px" }}>व्यवसायाची माहिती जतन करा</button>
          </form>
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>👥 ग्राहक / पुरवठादार मास्टर</h2>
          <form onSubmit={saveContact}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: "9px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>नाव<input required value={contactName} onChange={e => setContactName(e.target.value)} placeholder="पार्टीचे नाव" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>प्रकार<select value={contactType} onChange={e => setContactType(e.target.value)} style={fieldStyle}><option>ग्राहक</option><option>पुरवठादार</option><option>दोन्ही</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>मोबाईल<input value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder="मोबाईल नंबर" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>GSTIN<input value={contactGstin} onChange={e => setContactGstin(e.target.value)} placeholder="ऐच्छिक" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>पत्ता<input value={contactAddress} onChange={e => setContactAddress(e.target.value)} placeholder="ऐच्छिक" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>राज्य<input value={contactState} onChange={e => setContactState(e.target.value)} placeholder="उदा. Maharashtra" style={fieldStyle} /></label>
            </div>
            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: "10px" }}>＋ पार्टी जतन करा</button>
          </form>
          {contacts.length > 0 && <div style={{ display: "grid", gap: "8px", marginTop: "12px" }}>{contacts.map(c => <div key={c.id} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "10px", padding: "10px", display: "flex", justifyContent: "space-between", gap: "8px" }}><div><strong>{c.name} · {c.type}</strong><div style={{ ...styles.muted, fontSize: "11px" }}>{[c.phone,c.gstin,c.address,c.state].filter(Boolean).join(" · ")}</div></div><button type="button" onClick={() => deleteContact(c.id)} style={{ background: "#482b34", color: "#ffd8dc", border: "1px solid #74454b", borderRadius: "7px", padding: "6px" }}>हटवा</button></div>)}</div>}
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>📦 सुरुवातीचा स्टॉक आणि स्टॉक सारांश</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 12px" }}>प्रत्येक वस्तूचा सुरुवातीचा साठा भरा. त्यानंतर खरेदी वाढवेल आणि विक्री कमी करेल.</p>
          <form onSubmit={saveOpeningStock}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "9px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>वस्तूचे नाव<input required value={openingItem} onChange={e => setOpeningItem(e.target.value)} placeholder="उदा. साखर" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>सुरुवातीचे प्रमाण<input required type="number" min="0" step="0.001" value={openingQuantity} onChange={e => setOpeningQuantity(e.target.value)} style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>युनिट<select value={openingUnit} onChange={e => setOpeningUnit(e.target.value)} style={fieldStyle}><option>नग</option><option>किलो</option><option>ग्रॅम</option><option>लिटर</option><option>मीटर</option><option>डझन</option><option>बॉक्स</option><option>सेवा</option><option>इतर</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>HSN / SAC<input value={openingHsn} onChange={e => setOpeningHsn(e.target.value)} placeholder="ऐच्छिक" style={fieldStyle} /></label>
            </div>
            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: "10px" }}>＋ सुरुवातीचा स्टॉक जतन करा</button>
          </form>
          {openingStocks.length > 0 && <div style={{ marginTop: "10px" }}>{openingStocks.map(row => <div key={row.id} style={{ ...styles.muted, fontSize: "11px", marginTop: "4px" }}>{row.item}: {row.quantity} {row.unit} <button type="button" onClick={() => deleteOpeningStock(row.id)} style={{ background: "#482b34", color: "#ffd8dc", border: "1px solid #74454b", borderRadius: "6px", padding: "3px 7px" }}>हटवा</button></div>)}</div>}
          {stockLedger.length === 0 ? <p style={styles.muted}>स्टॉक पाहण्यासाठी आधी खरेदी / विक्री नोंदी जतन करा.</p> : <div style={{ display: "grid", gap: "8px" }}>
            {stockLedger.map(row => <div key={row.item.toLocaleLowerCase()} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "10px", padding: "11px", display: "flex", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}><div><strong>{row.item}</strong><div style={{ ...styles.muted, fontSize: "11px" }}>सुरुवात {row.opening} · खरेदी {row.purchased} · विक्री {row.sold} · युनिट {row.unit}{row.hsn ? " · HSN " + row.hsn : ""}</div></div><strong style={{ color: row.stock < 0 ? "#ffb2a9" : "#83d9ad" }}>शिल्लक: {row.stock} {row.unit}</strong></div>)}
          </div>}
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "10px" }}>टीप: सुरुवातीचा स्टॉक + खरेदी − विक्री असा प्राथमिक प्रमाण हिशोब आहे. तुटफूट, परतावा, वेगवेगळी युनिट रूपांतरे आणि गोदामनिहाय स्टॉक यात नाही. समान वस्तूचे नाव व युनिट सातत्याने वापरा.</p>
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>🧾 इतर खर्च व्यवस्थापन</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 14px" }}>भाडे, पगार, वीज, वाहतूक आणि इतर खर्च स्वतंत्र नोंदवा.</p>
          <form onSubmit={saveExpense}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "10px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>खर्चाचे नाव<input required value={expenseName} onChange={e => setExpenseName(e.target.value)} placeholder="उदा. दुकान भाडे" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>प्रकार<select value={expenseCategory} onChange={e => setExpenseCategory(e.target.value)} style={fieldStyle}><option>भाडे</option><option>पगार</option><option>वीज</option><option>वाहतूक</option><option>फोन / इंटरनेट</option><option>दुरुस्ती</option><option>कार्यालयीन खर्च</option><option>इतर</option></select></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>रक्कम (₹)<input required type="number" min="0.01" step="0.01" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value)} placeholder="उदा. 1500" style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>दिनांक<input required type="date" value={expenseDate} onChange={e => setExpenseDate(e.target.value)} style={fieldStyle} /></label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>नोंद (ऐच्छिक)<input value={expenseNote} onChange={e => setExpenseNote(e.target.value)} placeholder="पावती / तपशील" style={fieldStyle} /></label>
            </div>
            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: "12px" }}>＋ खर्च जतन करा</button>
          </form>
          <div style={{ marginTop: "15px" }}><strong>अलीकडील खर्च ({expenses.length})</strong>
            {expenses.length === 0 ? <p style={styles.muted}>अजून खर्च नोंदी नाहीत.</p> : expenses.slice(0, 30).map(row => <div key={row.id} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "10px", padding: "11px", marginTop: "8px", display: "flex", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}><div><strong>{row.name} · {row.category}</strong><div style={{ ...styles.muted, fontSize: "12px" }}>{row.date}{row.note ? " · " + row.note : ""}</div></div><div><strong>₹{Number(row.amount).toFixed(2)}</strong> <button type="button" onClick={() => deleteExpense(row.id)} style={{ background: "#482b34", color: "#ffd8dc", border: "1px solid #74454b", borderRadius: "7px", padding: "6px" }}>हटवा</button></div></div>)}
          </div>
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "12px" }}>टीप: इतर खर्च नोंदींमध्ये GST/ITC वर्गीकरण नाही; अधिकृत हिशोबासाठी पावत्या व करपात्रता तपासा.</p>
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>🎨 मोफत Logo Maker</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 13px" }}>नाव लिहा, डिझाइनचा आकार व रंग निवडा आणि लगेच लोगो तयार करून SVG फाइल डाउनलोड करा. ही सुविधा वेबसाइटमध्येच चालते; API की किंवा पैसे लागत नाहीत.</p>
          <form onSubmit={generateFreeLogo}>
            <label style={{ display: "block", color: "#b8d4e8", fontSize: "12px" }}>ब्रँड / दुकान / व्यवसायाचे नाव
              <input value={logoName} onChange={e => setLogoName(e.target.value)} maxLength={36} placeholder="उदा. NIRANJAN STORES" style={fieldStyle} />
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "10px", marginTop: "10px" }}>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>लोगोचा आकार
                <select value={logoStyle} onChange={e => setLogoStyle(e.target.value)} style={fieldStyle}><option>गोल</option><option>शील्ड</option><option>चौकोनी</option></select>
              </label>
              <label style={{ color: "#b8d4e8", fontSize: "12px" }}>मुख्य रंग
                <select value={logoColor} onChange={e => setLogoColor(e.target.value)} style={fieldStyle}><option value="#1689e8">निळा</option><option value="#16845b">हिरवा</option><option value="#8b5cf6">जांभळा</option><option value="#d97706">केशरी</option><option value="#dc3655">लाल</option><option value="#172536">काळा</option></select>
              </label>
            </div>
            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: "12px" }}>✨ मोफत लोगो तयार करा</button>
          </form>
          {logoSvg && <div style={{ marginTop: "14px", background: "#ffffff", borderRadius: "12px", padding: "8px", textAlign: "center" }}>
            <img alt="तयार केलेला लोगो" src={"data:image/svg+xml;charset=utf-8," + encodeURIComponent(logoSvg)} style={{ display: "block", width: "100%", maxWidth: "520px", margin: "0 auto", height: "auto" }} />
            <button type="button" onClick={downloadFreeLogo} style={{ ...styles.button, width: "100%", marginTop: "8px" }}>⬇️ लोगो डाउनलोड करा (SVG)</button>
          </div>}
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "10px" }}>टीप: हा मोफत टेम्पलेट-आधारित लोगो जनरेटर आहे; फोटोसारख्या AI प्रतिमा किंवा प्रगत चित्रनिर्मिती नाही. SVG फाइल अनेक डिझाइन अॅपमध्ये उघडता येते.</p>
        </section>

        <section style={{ ...styles.panel, marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 6px", fontSize: "20px" }}>📢 मोफत Advertisement Maker</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 13px" }}>ब्रँडचे नाव, जाहिरात मजकूर आणि उत्पादनाचा फोटो जोडा. तयार पोस्टर PNG मध्ये डाउनलोड करा. ही सुविधा तुमच्या मोबाईलमध्येच चालते; API की किंवा पैसे लागत नाहीत.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "10px" }}>
            <label style={{ color: "#b8d4e8", fontSize: "12px" }}>ब्रँडचे नाव<input value={adBrand} onChange={e => setAdBrand(e.target.value)} maxLength={34} placeholder="उदा. सद्गुरू अगरबत्ती" style={fieldStyle} /></label>
            <label style={{ color: "#b8d4e8", fontSize: "12px" }}>मुख्य जाहिरात मजकूर<input value={adHeadline} onChange={e => setAdHeadline(e.target.value)} maxLength={48} style={fieldStyle} /></label>
            <label style={{ color: "#b8d4e8", fontSize: "12px" }}>छोटी ओळ<input value={adTagline} onChange={e => setAdTagline(e.target.value)} maxLength={58} style={fieldStyle} /></label>
            <label style={{ color: "#b8d4e8", fontSize: "12px" }}>पोस्टरचा रंग<select value={adTheme} onChange={e => setAdTheme(e.target.value)} style={fieldStyle}><option>केशरी</option><option>निळा</option><option>हिरवा</option><option>जांभळा</option><option>गुलाबी</option></select></label>
          </div>
          <label style={{ display: "block", color: "#b8d4e8", fontSize: "12px", marginTop: "10px" }}>उत्पादनाचा फोटो अपलोड करा (कमाल 8 MB)<input type="file" accept="image/*" onChange={handleAdPhoto} style={{ ...fieldStyle, padding: "8px" }} /></label>
          <div style={{ marginTop: "14px", background: "#ffffff", borderRadius: "12px", padding: "8px" }}><canvas ref={adCanvasRef} width="1080" height="1350" aria-label="जाहिरात पोस्टर पूर्वदृश्य" style={{ display: "block", width: "100%", maxWidth: "540px", height: "auto", margin: "0 auto" }} /></div>
          <button type="button" onClick={downloadAdvertisement} style={{ ...styles.button, width: "100%", marginTop: "10px" }}>⬇️ जाहिरात डाउनलोड करा (PNG)</button>
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "10px" }}>टीप: हा मोफत टेम्पलेट-आधारित पोस्टर जनरेटर आहे; Gemini सारखी नवीन AI चित्रनिर्मिती नाही. तुमचा उत्पादन फोटो आणि मजकूर वापरून जाहिरात तयार होते.</p>
        </section>

        <section style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "10px", flexWrap: "wrap", marginBottom: "13px" }}>
            <div><h2 style={{ margin: "0 0 5px", fontSize: "21px" }}>तुमचे AI विभाग</h2><p style={{ ...styles.muted, margin: 0, fontSize: "13px" }}>कामानुसार विभाग निवडा.</p></div>
          </div>
          <nav style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "12px" }}>
            {["सर्व Agents", "Business", "Create"].map(tab => <button key={tab} onClick={() => setActive(tab)} style={{ whiteSpace: "nowrap", border: "1px solid " + (active === tab ? "#55baff" : "#294965"), background: active === tab ? "#155b91" : "#10263c", color: "white", padding: "9px 14px", borderRadius: "24px", cursor: "pointer" }}>{tab === "Business" ? "🏢 Business" : tab === "Create" ? "✨ Creative" : "▦ सर्व Agents"}</button>)}
          </nav>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: "12px" }}>
            {visibleAgents.map(agent => <button key={agent.name} onClick={() => chooseAgent(agent)} style={{ textAlign: "left", minHeight: "142px", padding: "15px", borderRadius: "15px", border: "1px solid #254766", background: "linear-gradient(145deg,#122e49,#0d2238)", color: "white", cursor: "pointer" }}>
              <div style={{ fontSize: "28px", marginBottom: "9px" }}>{agent.icon}</div>
              <div style={{ fontWeight: 750, fontSize: "14px", marginBottom: "6px" }}>{agent.name}</div>
              <div style={{ color: "#a9bfd4", fontSize: "12px", lineHeight: 1.45 }}>{agent.desc}</div>
              <div style={{ color: "#63bdff", fontSize: "11px", marginTop: "11px" }}>निवडा →</div>
            </button>)}
          </div>
        </section>

        <section style={{ ...styles.panel, marginBottom: "20px" }}>
          <h2 style={{ margin: "0 0 8px", fontSize: "19px" }}>📈 Business Overview आणि रिपोर्ट</h2>
          <p style={{ ...styles.muted, fontSize: "13px", lineHeight: 1.6, margin: "0 0 14px" }}>सेव्ह केलेल्या विक्री-खरेदी नोंदींवर आधारित एकत्रित सारांश.</p>
          <div style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "12px", padding: "13px", marginBottom: "14px" }}>
            <label style={{ color: "#b8d4e8", fontSize: "12px" }}>महिना निवडा
              <input type="month" value={reportMonth} onChange={e => setReportMonth(e.target.value)} style={fieldStyle} />
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: "10px", marginTop: "12px" }}>
              {[
                ["महिन्याची विक्री", monthSalesTaxable, monthSales.length + " नोंदी"],
                ["महिन्याची खरेदी", monthPurchaseTaxable, monthPurchases.length + " नोंदी"],
                ["विक्री GST", monthSalesGST, "नोंदींमधील GST"],
                ["खरेदी GST", monthPurchaseGST, "नोंदींमधील GST"],
                ["विक्री CGST", monthSalesGSTSplit.cgst, "विक्री नोंदी"],
                ["विक्री SGST", monthSalesGSTSplit.sgst, "विक्री नोंदी"],
                ["विक्री IGST", monthSalesGSTSplit.igst, "विक्री नोंदी"],
                ["खरेदी CGST", monthPurchaseGSTSplit.cgst, "खरेदी नोंदी"],
                ["खरेदी SGST", monthPurchaseGSTSplit.sgst, "खरेदी नोंदी"],
                ["खरेदी IGST", monthPurchaseGSTSplit.igst, "खरेदी नोंदी"],
                ["GST विभागणी बाकी", monthSalesGSTSplit.unclassified + monthPurchaseGSTSplit.unclassified, "जुन्या नोंदींमध्ये प्रकार नव्हता"],
                ["GST फरक (अंदाजे)", monthSalesGST - monthPurchaseGST, "इनपुट/आउटपुट तपासणी आवश्यक"],
                ["इतर खर्च", monthExpenseTotal, monthExpenseRows.length + " नोंदी"],
                ["नफा अंदाज (करापूर्वी)", monthProfitEstimate, "विक्री − खरेदी − इतर खर्च"]
              ].map(([label, amount, detail]) => <div key={label} style={{ background: "#102b45", border: "1px solid #294965", borderRadius: "10px", padding: "11px" }}><div style={{ color: "#a9bfd4", fontSize: "11px" }}>{label}</div><div style={{ fontSize: "16px", fontWeight: 750, marginTop: "7px" }}>₹{Number(amount).toFixed(2)}</div><div style={{ color: "#7898b4", fontSize: "10px", marginTop: "4px" }}>{detail}</div></div>)}
            </div>
            <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, margin: "12px 0 0" }}>टीप: हा प्राथमिक अंदाज आहे. CGST/SGST किंवा IGST प्रकार व्यवहार नोंदवताना तुम्ही निवडता; राज्य व Place of Supply तपासूनच निवडा. जुन्या नोंदींची विभागणी उपलब्ध नाही. हा अधिकृत GSTR-1 / GSTR-3B रिपोर्ट किंवा करदेयक नाही.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "10px" }}>
            {[
              ["एकूण विक्री", salesTotal, salesRows.length + " नोंदी"],
              ["एकूण खरेदी", purchaseTotal, purchaseRows.length + " नोंदी"],
              ["विक्रीवरील GST", salesGST, "नोंदींमधील GST"],
              ["खरेदीवरील GST", purchaseGST, "नोंदींमधील GST"],
              ["GST फरक (अंदाजे)", salesGST - purchaseGST, "फक्त साधा फरक"]
            ].map(([label, amount, detail]) => <div key={label} style={{ background: "#0a2035", border: "1px solid #244562", borderRadius: "12px", padding: "13px" }}><div style={{ color: "#a9bfd4", fontSize: "12px" }}>{label}</div><div style={{ fontSize: "18px", fontWeight: 700, marginTop: "8px" }}>₹{Number(amount).toFixed(2)}</div><div style={{ color: "#7898b4", fontSize: "10px", marginTop: "4px" }}>{detail}</div></div>)}
          </div>
          <button type="button" onClick={exportTransactions} style={{ ...styles.button, width: "100%", marginTop: "14px" }}>⬇️ विक्री-खरेदी रिपोर्ट डाउनलोड (CSV / Excel)</button>
          <button type="button" onClick={exportPurchaseReport} style={{ ...styles.button, width: "100%", marginTop: "10px", background: "#176b62" }}>⬇️ खरेदी रिपोर्ट डाउनलोड (CSV / Excel)</button>
          <button type="button" onClick={exportMonthlyReport} style={{ ...styles.button, width: "100%", marginTop: "10px", background: "#245f86" }}>⬇️ निवडलेल्या महिन्याचा रिपोर्ट डाउनलोड (CSV)</button>
          <button type="button" onClick={exportExpensesReport} style={{ ...styles.button, width: "100%", marginTop: "10px", background: "#176b62" }}>⬇️ इतर खर्च रिपोर्ट डाउनलोड (CSV)</button>
          <button type="button" onClick={exportFullBackup} style={{ ...styles.button, width: "100%", marginTop: "10px", background: "#5b4b91" }}>⬇️ पूर्ण डेटा बॅकअप डाउनलोड (JSON)</button>
          <label style={{ display: "block", marginTop: "10px", color: "#b8d4e8", fontSize: "12px" }}>बॅकअपमधून डेटा परत आणा
            <input type="file" accept=".json,application/json" onChange={importFullBackup} style={{ ...fieldStyle, padding: "8px" }} />
          </label>
          <p style={{ ...styles.muted, fontSize: "11px", lineHeight: 1.5, marginTop: "12px" }}>महत्त्वाचे: हा नोंदींवर आधारित प्राथमिक सारांश आहे; अधिकृत GST रिटर्न किंवा करदेयक गणना नाही. CGST/SGST/IGST विभागणीसाठी व्यवहारातील निवड व Place of Supply योग्य असणे आवश्यक आहे. HSN/SAC आणि इतर नियम स्वतंत्रपणे तपासा. डेटा सध्या फक्त या ब्राउझरमध्ये आहे.</p>
        </section>

        <footer style={{ textAlign: "center", color: "#7898b4", fontSize: "11px", padding: "12px 0 22px" }}>NIRANJAN SUPER AI © 2026 · तुमचे काम, एकाच ठिकाणी</footer>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
