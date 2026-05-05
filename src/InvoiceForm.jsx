import React, { useState, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f7f6f2;
    --surface: #ffffff;
    --border: #e2e0d8;
    --border-strong: #c8c5bc;
    --text: #1a1916;
    --text-secondary: #6b6860;
    --text-muted: #a8a59d;
    --accent: #1a1916;
    --accent-fg: #ffffff;
    --red: #c0392b;
    --green: #27ae60;
    --radius: 10px;
    --radius-sm: 6px;
    --shadow: 0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04);
    --shadow-md: 0 2px 8px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.06);
  }

  body { background: var(--bg); }

  .wrap {
    font-family: 'IBM Plex Sans', sans-serif;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1.5rem 4rem;
    min-height: 100vh;
    color: var(--text);
    background: var(--bg);
  }

  /* Header */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
    padding-bottom: 1.25rem;
    border-bottom: 1.5px solid var(--border-strong);
  }

  .header-left { display: flex; align-items: baseline; gap: 10px; }

  .logo {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.3px;
    color: var(--text);
  }

  .logo-dot { color: var(--red); }

  .header-sub {
    font-size: 11px;
    color: var(--text-muted);
    font-family: 'IBM Plex Mono', monospace;
    letter-spacing: 0.6px;
    text-transform: uppercase;
  }

  .header-badge {
    font-size: 10px;
    font-family: 'IBM Plex Mono', monospace;
    color: var(--text-muted);
    background: var(--border);
    padding: 3px 9px;
    border-radius: 20px;
    letter-spacing: 0.5px;
  }

  /* Main side-by-side layout */
  .main-layout {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 1.5rem;
    align-items: start;
  }

  .form-col {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .preview-col {
    position: sticky;
    top: 1.5rem;
  }

  .preview-placeholder {
    border: 1.5px dashed var(--border-strong);
    border-radius: 14px;
    padding: 2.5rem 1.5rem;
    text-align: center;
    color: var(--text-muted);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    background: var(--surface);
  }

  .preview-placeholder-icon {
    font-size: 32px;
    margin-bottom: 0.75rem;
    opacity: 0.3;
  }

  /* Card */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.25rem 1.5rem;
    box-shadow: var(--shadow);
  }

  /* Section label */
  .section-label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1.2px;
    font-family: 'IBM Plex Mono', monospace;
    margin-bottom: 1rem;
  }

  .section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* Grid */
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
  .full { grid-column: 1 / -1; }

  /* Field */
  .field { display: flex; flex-direction: column; gap: 5px; }

  label {
    font-size: 11px;
    font-weight: 500;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.7px;
    font-family: 'IBM Plex Mono', monospace;
  }

  input, select, textarea {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--text);
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 9px 12px;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
    width: 100%;
  }

  input::placeholder, textarea::placeholder { color: var(--text-muted); }

  input:focus, select:focus, textarea:focus {
    border-color: var(--text);
    background: var(--surface);
    box-shadow: 0 0 0 3px rgba(26,25,22,0.07);
  }

  textarea { resize: vertical; min-height: 68px; line-height: 1.5; }

  /* Payment toggle */
  .payment-toggle { display: flex; gap: 6px; }

  .payment-btn {
    flex: 1;
    padding: 9px 0;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--bg);
    font-size: 12px;
    font-weight: 600;
    font-family: 'IBM Plex Mono', monospace;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.15s;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .payment-btn:hover { border-color: var(--border-strong); color: var(--text); }
  .payment-btn.active { background: var(--accent); color: var(--accent-fg); border-color: var(--accent); }
  .payment-btn.active.cod { background: var(--red); border-color: var(--red); }
  .payment-btn.active.prepaid { background: var(--green); border-color: var(--green); }

  /* Total bar */
  .total-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    background: var(--bg);
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
  }

  .total-lbl {
    font-size: 10px;
    color: var(--text-muted);
    font-family: 'IBM Plex Mono', monospace;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .total-amt {
    font-size: 20px;
    font-weight: 600;
    font-family: 'IBM Plex Mono', monospace;
    color: var(--text);
  }

  .total-amt span {
    font-size: 12px;
    color: var(--text-muted);
    margin-left: 4px;
    font-weight: 400;
  }

  /* Generate button */
  .gen-btn {
    width: 100%;
    padding: 13px;
    background: var(--accent);
    color: var(--accent-fg);
    border: none;
    border-radius: var(--radius-sm);
    font-size: 12px;
    font-weight: 600;
    font-family: 'IBM Plex Mono', monospace;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: opacity 0.15s, transform 0.1s;
  }

  .gen-btn:hover { opacity: 0.88; }
  .gen-btn:active { opacity: 0.75; transform: scale(0.995); }

  /* Preview panel */
  .preview-panel {
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: var(--shadow-md);
    background: var(--surface);
  }

  .preview-header {
    padding: 10px 14px;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .preview-header-left { display: flex; align-items: center; gap: 7px; }
  .preview-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); }

  .preview-header span {
    font-size: 10px;
    color: var(--text-secondary);
    font-family: 'IBM Plex Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }

  .dl-btn {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    font-family: 'IBM Plex Mono', monospace;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--border-strong);
    padding: 4px 10px;
    border-radius: var(--radius-sm);
    cursor: pointer;
    letter-spacing: 0.4px;
    font-weight: 500;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .dl-btn:hover { background: var(--text); color: var(--accent-fg); border-color: var(--text); }
  .dl-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .label-canvas {
    padding: 1rem;
    background: #dddbd4;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    overflow: auto;
  }

  /* Label doc */
  .label-doc {
    border: 1px solid #000;
    font-family: 'Arial', sans-serif;
    font-size: 11px;
    color: #111;
    background: #fff;
    padding: 8px;
    width: 3in;
    height: 5in;
    box-sizing: border-box;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    flex-shrink: 0;
  }

  .ld-box { border: 1px solid #000; padding: 0.06in; margin-bottom: 0.06in; }
  .ld-header { border-bottom: 2px solid #000; padding-bottom: 0.08in; margin-bottom: 0.08in; font-weight: bold; font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; }
  .ld-section { margin-bottom: 0.08in; padding-bottom: 0.05in; border-bottom: 1px solid #000; }
  .ld-section:last-child { border-bottom: none; }
  .ld-section.payment-section { border-top: 2px solid #000; border-bottom: 2px solid #000; padding: 0.06in 0; margin: 0.05in 0; }
  .ld-label { font-size: 9px; font-weight: bold; color: #333; text-transform: uppercase; letter-spacing: 0.5px; }
  .ld-value { font-size: 11px; font-weight: bold; margin-top: 2px; }
  .ld-small { font-size: 10px; }
  .ld-row { display: flex; justify-content: space-between; align-items: center; margin: 2px 0; font-size: 10px; }

  .ld-product-table { width: 100%; border-collapse: collapse; font-size: 9px; margin: 0.05in 0; }
  .ld-product-table th { text-align: left; font-size: 8px; font-weight: bold; text-transform: uppercase; color: #000; padding: 3px 2px; border-bottom: 1.5px solid #000; border-top: 1.5px solid #000; letter-spacing: 0.3px; }
  .ld-product-table td { padding: 2px; vertical-align: top; border-bottom: 1px solid #333; font-weight: 500; }
  .ld-product-table th:last-child, .ld-product-table td:last-child { text-align: right; }
  .ld-product-table tr.total-row td { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; font-weight: bold; padding: 3px 2px; }

  @media print {
    body { margin: 0; }
    .label-doc { width: 3in; height: 5in; margin: 0; page-break-after: avoid; box-shadow: none; }
  }

  @media (max-width: 900px) {
    .main-layout { grid-template-columns: 1fr; }
    .preview-col { position: static; }
  }

  @media (max-width: 540px) {
    .grid { grid-template-columns: 1fr; }
    .wrap { padding: 1rem 1rem 3rem; }
  }
`;

const COMPANY = {
  name: "HOMOUNTAIN",
  phone: "+91 9328856046",
  address: "B-301, Sicilia Business Hub, Mota Varachha, Surat, Gujarat",
};

export default function ShippingLabelGenerator() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    pin: "",
    product: "",
    qty: 1,
    price: 0,
    payment: "COD",
    orderId: "",
    deliveryNotes: "No Open Delivery Available",
  });
  const [showPreview, setShowPreview] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const labelRef = useRef(null);

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const setPayment = (val) =>
    setForm((prev) => ({ ...prev, payment: val }));

  const fetchLocationFromPincode = async (pin) => {
    if (pin.length !== 6) return;

    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();

      if (data[0].Status === "Success") {
        const postOffice = data[0].PostOffice[0];

        setForm((prev) => ({
          ...prev,
          city: postOffice.District,
          state: postOffice.State,
        }));
      }
    } catch (err) {
      console.error("Pincode fetch error:", err);
    }
  };

  const total = (Number(form.qty) || 0) * (Number(form.price) || 0);

  const now = new Date().toLocaleString("en-IN", {
    dateStyle: "short",
    timeStyle: "short",
  });

  const handleGenerate = () => setShowPreview(true);

  const handleDownload = async () => {
    if (!labelRef.current) return;
    setDownloading(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("https://esm.sh/html2canvas@1.4.1"),
        import("https://esm.sh/jspdf@2.5.1"),
      ]);

      const canvas = await html2canvas(labelRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const doc = new jsPDF({ unit: "in", format: [3, 5] });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 0.1;
      const availW = pageW - margin * 2;
      const ratio = canvas.height / canvas.width;
      const drawH = availW * ratio;
      const startY = Math.max(margin, (pageH - drawH) / 2);

      doc.addImage(imgData, "PNG", margin, startY, availW, drawH);
      doc.save(`shipping-label-${form.orderId || "draft"}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("PDF generation failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="wrap">

        {/* Header */}
        <div className="header">
          <div className="header-left">
            <span className="logo"><span className="logo-dot">HOM</span>OUNTAIN</span>
            <span className="header-sub">Shipping Labels</span>
          </div>
          <span className="header-badge">v1.0</span>
        </div>

        {/* Side-by-side layout */}
        <div className="main-layout">

          {/* LEFT: Form */}
          <div className="form-col">

            <div className="card">
              <p className="section-label">Shipping Address</p>
              <div className="grid">
                <div className="field">
                  <label>Customer Name</label>
                  <input type="text" placeholder="Full name" value={form.name} onChange={set("name")} />
                </div>
                <div className="field">
                  <label>Mobile</label>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <span style={{
                      padding: "9px 10px",
                      background: "#eee",
                      border: "1px solid var(--border)",
                      borderRight: "none",
                      borderRadius: "6px 0 0 6px",
                      fontSize: "14px"
                    }}>
                      +91
                    </span>

                    <input
                      type="tel"
                      placeholder="XXXXXXXXXX"
                      value={form.mobile}
                      onChange={(e) => {
                        // only allow 10 digits
                        const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setForm(prev => ({ ...prev, mobile: val }));
                      }}
                      style={{ borderRadius: "0 6px 6px 0" }}
                    />
                  </div>
                </div>
                <div className="field full">
                  <label>Address</label>
                  <textarea placeholder="Street, House Number" value={form.address} onChange={set("address")} />
                </div>
                <div className="field">
                  <label>City</label>
                  <input type="text" placeholder="City" value={form.city} onChange={set("city")} />
                </div>
                <div className="field">
                  <label>State</label>
                  <input type="text" placeholder="State" value={form.state} onChange={set("state")} />
                </div>
                <div className="field">
                  <label>PIN Code</label>
                  <input
                    type="text"
                    placeholder="PIN"
                    value={form.pin}
                    onChange={(e) => {
                      const pin = e.target.value.replace(/\D/g, "").slice(0, 6);

                      setForm((prev) => ({ ...prev, pin }));

                      if (pin.length === 6) {
                        fetchLocationFromPincode(pin);
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="card">
              <p className="section-label">Order Details</p>
              <div className="grid">
                <div className="field">
                  <label>Order ID</label>
                  <input type="text" placeholder="e.g., 33991927" value={form.orderId} onChange={set("orderId")} />
                </div>
              </div>
            </div>

            <div className="card">
              <p className="section-label">Product Details</p>
              <div className="grid">
                <div className="field full">
                  <label>Product Name &amp; SKU</label>
                  <input
                    type="text"
                    placeholder="Product description / SKU"
                    value={form.product}
                    onChange={set("product")}
                  />
                  <select value={form.product} onChange={set("product")}>
                    <option value="">Select Product</option>
                    <option value="3 Layer Egg Storage Box with Airtight Lid">3 Layer Egg Storage Box with Airtight Lid</option>
                    {/* <option value="Tshirt White - SKU002">Tshirt White - SKU002</option>
                    <option value="Hoodie Blue - SKU003">Hoodie Blue - SKU003</option>
                    <option value="Cap Red - SKU004">Cap Red - SKU004</option> */}
                  </select>
                </div>
                <div className="field">
                  <label>Quantity</label>
                  <input type="number" min="1" value={form.qty} onChange={set("qty")} />
                </div>
                <div className="field">
                  <label>Price Per Unit (INR)</label>
                  <input type="number" min="0" value={form.price} onChange={set("price")} />
                </div>
              </div>
            </div>

            <div className="card">
              <p className="section-label">Payment &amp; Delivery</p>
              <div className="grid">
                <div className="field">
                  <label>Payment Mode</label>
                  <div className="payment-toggle">
                    <button
                      className={`payment-btn cod${form.payment === "COD" ? " active" : ""}`}
                      onClick={() => setPayment("COD")}
                    >COD</button>
                    <button
                      className={`payment-btn prepaid${form.payment === "Prepaid" ? " active" : ""}`}
                      onClick={() => setPayment("Prepaid")}
                    >Prepaid</button>
                  </div>
                </div>
                <div className="field full">
                  <label>Delivery Notes</label>
                  <input
                    type="text"
                    placeholder="e.g., No Open Delivery Available"
                    value={form.deliveryNotes}
                    onChange={set("deliveryNotes")}
                  />
                </div>
              </div>
            </div>

            <div className="card" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div className="total-bar">
                <div>
                  <div className="total-lbl">Order Total</div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px", fontFamily: "IBM Plex Mono, monospace" }}>
                    {form.qty} × ₹{Number(form.price).toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="total-amt">
                  ₹{total.toLocaleString("en-IN")}<span>INR</span>
                </div>
              </div>
              <button className="gen-btn" onClick={handleGenerate}>
                Generate Shipping Label →
              </button>
            </div>

          </div>
          {/* END LEFT */}

          {/* RIGHT: Preview */}
          <div className="preview-col">
            {!showPreview ? (
              <div className="preview-placeholder">
                <div className="preview-placeholder-icon">📦</div>
                <div>Label preview will<br />appear here</div>
              </div>
            ) : (
              <div className="preview-panel">
                <div className="preview-header">
                  <div className="preview-header-left">
                    <div className="preview-dot" />
                    <span>Preview — 3×5 in</span>
                  </div>
                  <button className="dl-btn" onClick={handleDownload} disabled={downloading}>
                    {downloading ? "Wait…" : "↓ PDF"}
                  </button>
                </div>
                <div className="label-canvas">
                  <div className="label-doc" ref={labelRef}>

                    <div className="ld-box">
                      <div className="ld-header">Ship to</div>
                      <div className="ld-value">{form.name || "—"}</div>
                      <div className="ld-small">
                        {form.address || "—"}<br />
                        {form.city}, {form.state} - {form.pin}<br />
                        {form.mobile ? `+91 ${form.mobile}` : "—"}
                      </div>
                      <div className="ld-section" style={{ marginTop: "0.06in" }}>
                        <div className="ld-label">Order Details</div>
                        <div className="ld-small" style={{ marginTop: "3px" }}>
                          <div className="ld-row">
                            <span>Order ID:</span>
                            <strong>{form.orderId || "—"}</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="ld-section payment-section">
                      <div style={{ textAlign: "center", fontWeight: "bold", fontSize: "10px" }}>
                        {form.payment === "COD" ? "CASH ON DELIVERY" : "PREPAID"}
                      </div>
                    </div>

                    <div className="ld-box">
                      <div className="ld-section">
                        <div className="ld-label">Delivery Instructions</div>
                        <div className="ld-small" style={{ marginTop: "3px", fontSize: "9px" }}>
                          {form.deliveryNotes}
                        </div>
                      </div>
                      <div className="ld-section">
                        <div style={{ fontSize: "9px", fontWeight: "bold" }}>
                          {COMPANY.name}<br />
                          {COMPANY.phone}<br />
                          {COMPANY.address}
                        </div>
                        <div style={{ textAlign: "right", fontSize: "8px", marginTop: "2px" }}>
                          {now}
                        </div>
                      </div>
                    </div>

                    <div className="ld-box">
                      <table className="ld-product-table">
                        <thead>
                          <tr>
                            <th>Product / SKU</th>
                            <th>Qty</th>
                            <th>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>{form.product || "—"}</td>
                            <td>{form.qty}</td>
                            <td>₹{(Number(form.price) * Number(form.qty)).toLocaleString("en-IN")}</td>
                          </tr>
                          <tr className="total-row">
                            <td colSpan={2}>Total</td>
                            <td>₹{total.toLocaleString("en-IN")} INR</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>
          {/* END RIGHT */}

        </div>
      </div>
    </>
  );
}