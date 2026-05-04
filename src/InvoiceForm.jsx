import React, { useState, useRef } from "react";


const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .wrap {
    font-family: 'IBM Plex Sans', sans-serif;
    padding: 1.5rem;
    max-width: 800px;
    background: #fff;
    min-height: 100vh;
    color: #111;
  }

  .header {
    display: flex;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1.5px solid #111;
  }

  .header h1 {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 18px;
    font-weight: 500;
    letter-spacing: -0.5px;
  }

  .header span {
    font-size: 12px;
    color: #888;
    font-family: 'IBM Plex Mono', monospace;
    letter-spacing: 0.5px;
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .grid-3 { grid-template-columns: 1fr 1fr 1fr; }

  .field { display: flex; flex-direction: column; gap: 5px; }
  .field.full { grid-column: 1 / -1; }

  label {
    font-size: 11px;
    font-weight: 500;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-family: 'IBM Plex Mono', monospace;
  }

  input, select, textarea {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 14px;
    color: #111;
    background: #fff;
    border: 0.5px solid #bbb;
    border-radius: 8px;
    padding: 9px 12px;
    outline: none;
    transition: border-color 0.15s;
    width: 100%;
  }

  input:focus, select:focus, textarea:focus {
    border-color: #111;
    box-shadow: 0 0 0 2px rgba(0,0,0,0.06);
  }

  textarea { resize: vertical; min-height: 72px; }

  .section-label {
    font-size: 11px;
    font-weight: 500;
    color: #aaa;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: 'IBM Plex Mono', monospace;
    margin: 1.5rem 0 0.75rem;
    padding-bottom: 6px;
    border-bottom: 0.5px solid #eee;
  }

  .payment-toggle { display: flex; gap: 8px; }

  .payment-btn {
    flex: 1;
    padding: 9px 0;
    border: 0.5px solid #bbb;
    border-radius: 8px;
    background: #fff;
    font-size: 13px;
    font-weight: 500;
    font-family: 'IBM Plex Mono', monospace;
    color: #666;
    cursor: pointer;
    transition: all 0.15s;
    letter-spacing: 0.5px;
  }

  .payment-btn.active {
    background: #111;
    color: #fff;
    border-color: #111;
  }

  @media print {
  body {
    margin: 0;
  }

  .label-doc {
    width: 3in;
    height: 5in;
    margin: 0;
    page-break-after: avoid;
  }
}

  .total-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    background: #f5f5f5;
    border-radius: 8px;
    border: 0.5px solid #eee;
    margin-top: 1.5rem;
  }

  .total-bar .lbl {
    font-size: 11px;
    color: #aaa;
    font-family: 'IBM Plex Mono', monospace;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .total-bar .amt {
    font-size: 20px;
    font-weight: 500;
    font-family: 'IBM Plex Mono', monospace;
  }

  .total-bar .amt span {
    font-size: 13px;
    color: #888;
    margin-left: 4px;
  }

  .gen-btn {
    width: 100%;
    margin-top: 1rem;
    padding: 12px;
    background: #111;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    font-family: 'IBM Plex Mono', monospace;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    cursor: pointer;
    transition: opacity 0.15s;
  }

  .gen-btn:hover { opacity: 0.85; }
  .gen-btn:active { opacity: 0.7; }

  .preview {
    margin-top: 1.5rem;
    border: 0.5px solid #ddd;
    border-radius: 12px;
    overflow: hidden;
  }

  .preview-header {
    padding: 10px 16px;
    background: #f9f9f9;
    border-bottom: 0.5px solid #eee;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .preview-header span {
    font-size: 11px;
    color: #aaa;
    font-family: 'IBM Plex Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }

  .dl-btn {
    font-size: 11px;
    font-family: 'IBM Plex Mono', monospace;
    color: #555;
    background: none;
    border: 0.5px solid #ccc;
    padding: 4px 10px;
    border-radius: 8px;
    cursor: pointer;
    letter-spacing: 0.5px;
  }

  .dl-btn:hover { background: #fff; }
  .dl-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .label-canvas { padding: 0.2rem; background: #fff; }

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
  }

  .ld-box {
  border: 1px solid #000;
  padding: 0.06in;
  margin-bottom: 0.06in;
}

  .ld-header { 
    border-bottom: 2px solid #000; 
    padding-bottom: 0.08in;
    margin-bottom: 0.08in;
    font-weight: bold;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }

  .ld-section {
    margin-bottom: 0.08in;
    padding-bottom: 0.05in;
    border-bottom: 1px solid #000;
  }

  .ld-section:last-child { border-bottom: none; }
  .ld-section.payment-section {
    border-top: 2px solid #000;
    border-bottom: 2px solid #000;
    padding: 0.06in 0;
    margin: 0.05in 0;
  }

  .ld-label { font-size: 9px; font-weight: bold; color: #333; text-transform: uppercase; letter-spacing: 0.5px; }
  .ld-value { font-size: 11px; font-weight: bold; margin-top: 2px; }
  .ld-small { font-size: 10px; }

  .ld-row { display: flex; justify-content: space-between; align-items: center; margin: 2px 0; font-size: 10px; }
  .ld-col-left { flex: 1; }
  .ld-col-right { text-align: right; }


  .ld-product-table { width: 100%; border-collapse: collapse; font-size: 9px; margin: 0.05in 0; }
  .ld-product-table th {
    text-align: left;
    font-size: 8px;
    font-weight: bold;
    text-transform: uppercase;
    color: #000;
    padding: 3px 2px;
    border-bottom: 1.5px solid #000;
    border-top: 1.5px solid #000;
    letter-spacing: 0.3px;
  }
  .ld-product-table td { padding: 2px; vertical-align: top; border-bottom: 1px solid #333; font-weight: 500; }
  .ld-product-table th:last-child, .ld-product-table td:last-child { text-align: right; }
  .ld-product-table tr.total-row td {
    border-top: 1.5px solid #000;
    border-bottom: 1.5px solid #000;
    font-weight: bold;
    padding: 3px 2px;
  }

  .ld-footer {
    margin-top: 0.03in;
    padding-top: 0.03in;
    border-top: 1px solid #000;
    text-align: center;
    font-size: 8px;
    font-weight: bold;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: #333;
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

      const doc = new jsPDF({ unit: "in", format: [3, 5] })
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();

      const margin = 0.1;
      const availW = pageW - margin * 2;
      const ratio = canvas.height / canvas.width;
      const drawH = availW * ratio;
      const startY = Math.max(margin, (pageH - drawH) / 2);

      doc.addImage(imgData, "PNG", margin, startY, availW, drawH);
      doc.save(`shipping-label-${form.orderId}.pdf`);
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
        <div className="header">
          <h1>HOMOUNTAIN</h1>
          <span>Shipping Label Generator</span>
        </div>

        <p className="section-label">Shipping Address</p>
        <div className="grid">
          <div className="field">
            <label>Customer name</label>
            <input
              type="text"
              placeholder="Full name"
              value={form.name}
              onChange={set("name")}
            />
          </div>
          <div className="field">
            <label>Mobile</label>
            <input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={form.mobile}
              onChange={set("mobile")}
            />
          </div>
          <div className="field full">
            <label>Address</label>
            <textarea
              placeholder="Street, House Number"
              value={form.address}
              onChange={set("address")}
            />
          </div>
          <div className="field">
            <label>City</label>
            <input
              type="text"
              placeholder="City"
              value={form.city}
              onChange={set("city")}
            />
          </div>
          <div className="field">
            <label>State</label>
            <input
              type="text"
              placeholder="State"
              value={form.state}
              onChange={set("state")}
            />
          </div>
          <div className="field">
            <label>PIN Code</label>
            <input
              type="text"
              placeholder="PIN"
              value={form.pin}
              onChange={set("pin")}
            />
          </div>
        </div>

        <p className="section-label">Order Details</p>
        <div className="grid">
          <div className="field">
            <label>Order ID</label>
            <input
              type="text"
              placeholder="e.g., 33991927"
              value={form.orderId}
              onChange={set("orderId")}
            />
          </div>
        </div>

        <p className="section-label">Product Details</p>
        <div className="grid">
          <div className="field full">
            <label>Product name & SKU</label>
            <input
              type="text"
              placeholder="Product description / SKU"
              value={form.product}
              onChange={set("product")}
            />
          </div>
          <div className="field">
            <label>Quantity</label>
            <input
              type="number"
              min="1"
              value={form.qty}
              onChange={set("qty")}
            />
          </div>
          <div className="field">
            <label>Price per unit (INR)</label>
            <input
              type="number"
              min="0"
              value={form.price}
              onChange={set("price")}
            />
          </div>
        </div>

        <p className="section-label">Payment & Delivery</p>
        <div className="grid">
          <div className="field">
            <label>Payment Mode</label>
            <div className="payment-toggle">
              <button
                className={`payment-btn${form.payment === "COD" ? " active" : ""}`}
                onClick={() => setPayment("COD")}
              >
                COD
              </button>
              <button
                className={`payment-btn${form.payment === "Prepaid" ? " active" : ""}`}
                onClick={() => setPayment("Prepaid")}
              >
                Prepaid
              </button>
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

        <button className="gen-btn" onClick={handleGenerate}>
          Generate Shipping Label
        </button>

        {showPreview && (
          <div className="preview">
            <div className="preview-header">
              <span>Label Preview (3×5 inches)</span>
              <button
                className="dl-btn"
                onClick={handleDownload}
                disabled={downloading}
              >
                {downloading ? "Generating…" : "Download PDF ↓"}
              </button>
            </div>
            <div className="label-canvas">
              <div className="label-doc" ref={labelRef}>

                <div className="ld-box">
                  {/* Ship To */}
                  <div className="ld-header">Ship to</div>
                  <div className="ld-value">{form.name || "—"}</div>
                  <div className="ld-small">
                    {form.address || "—"}
                    <br />
                    {form.city}, {form.state} - {form.pin}
                    <br />
                    {form.mobile || "—"}
                  </div>

                  <div className="ld-section">
                    <div className="ld-label">Order Details</div>
                    <div className="ld-small" style={{ marginTop: "3px" }}>
                      <div className="ld-row">
                        <span>Order ID:</span>
                        <strong>{form.orderId}</strong>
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



                  {/* Company Info */}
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
                  {/* Product Table */}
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
    </>
  );
}
