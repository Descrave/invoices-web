"use client";
import { useEffect, useState } from 'react';
import { Add24Regular } from '@fluentui/react-icons';

const F = ({ label, ...p }) => <label className="field"><span>{label}</span><input {...p} /></label>;
const S = ({ label, children, ...p }) => <label className="field"><span>{label}</span><select {...p}>{children}</select></label>;
const today = () => new Date().toISOString().slice(0, 10);

export default function CompanyDocumentsPanel({ token, businessId, api }) {
  const [setup, setSetup] = useState({ documentTypes: [], templates: [], business: null });
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(null);
  const [preview, setPreview] = useState(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const r = (p, m = 'GET', b) => api(p, m, b, token);

  const blank = () => ({
    documentNumber: '', documentType: 'general', title: '', documentDate: today(),
    recipientName: '', recipientCompany: '', recipientEmail: '', recipientAddress: '',
    subject: '', content: [], plainTextContent: '', notes: '', footer: '', status: 'draft',
    brandingSnapshot: setup.business || {}, metadata: {},
  });

  async function load() {
    try {
      const [a, b] = await Promise.all([
        r(`/api/businesses/${businessId}/company-documents/setup`),
        r(`/api/businesses/${businessId}/company-documents`),
      ]);
      setSetup(a);
      setRows(b.documents || []);
    } catch (e) { setMsg(e.message); }
  }

  useEffect(() => { load(); }, [businessId]);

  const edit = (x) => setForm({
    id: x.id,
    documentNumber: x.document_number || '', documentType: x.document_type, title: x.title,
    documentDate: String(x.document_date).slice(0, 10), recipientName: x.recipient_name || '',
    recipientCompany: x.recipient_company || '', recipientEmail: x.recipient_email || '',
    recipientAddress: x.recipient_address || '', subject: x.subject || '', content: x.content || [],
    plainTextContent: x.plain_text_content || '', notes: x.notes || '', footer: x.footer || '',
    status: x.status, brandingSnapshot: x.branding_snapshot || {}, metadata: x.metadata || {},
  });

  async function save() {
    setBusy(true); setMsg('');
    try {
      const x = await r(
        `/api/businesses/${businessId}/company-documents${form.id ? `/${form.id}` : ''}`,
        form.id ? 'PUT' : 'POST',
        { ...form, documentNumber: form.documentNumber || null, recipientEmail: form.recipientEmail || null },
      );
      setForm(null);
      await load();
      setPreview(x.document);
      setMsg('Document saved.');
    } catch (e) { setMsg(e.message); } finally { setBusy(false); }
  }

  async function finalize(x) {
    if (!window.confirm('Finalize this document?')) return;
    setBusy(true); setMsg('');
    try {
      const y = await r(`/api/businesses/${businessId}/company-documents/${x.id}/finalize`, 'POST', {});
      setPreview(y.document);
      await load();
      setMsg('Document finalized.');
    } catch (e) { setMsg(e.message); } finally { setBusy(false); }
  }

  const getPdf = async (x) => {
    const response = await fetch(`${API}/api/businesses/${businessId}/company-documents/${x.id}/pdf`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || 'Company Document PDF download failed');
    }
    return response.blob();
  };

  const pdfName = (x) => {
    const safe = String(x.document_number || x.title || 'company-document')
      .trim().replace(/[^a-z0-9._-]+/gi, '-').replace(/^-+|-+$/g, '');
    return `${safe || 'company-document'}.pdf`;
  };

  const savePdfBlob = (x, blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = pdfName(x);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const downloadPdf = async (x) => {
    setBusy(true); setMsg('');
    try {
      savePdfBlob(x, await getPdf(x));
      setMsg('Company Document PDF downloaded.');
    } catch (e) { setMsg(e.message); } finally { setBusy(false); }
  };

  const emailRecipient = async (x) => {
    if (!x.recipient_email) {
      setMsg('Add a recipient email address before using Email Recipient.');
      return;
    }
    setBusy(true); setMsg('');
    try {
      savePdfBlob(x, await getPdf(x));
      const company = x.branding_snapshot?.invoice_display_name || x.branding_snapshot?.trading_name || x.branding_snapshot?.legal_name || setup.business?.trading_name || setup.business?.legal_name || 'Company';
      const recipient = x.recipient_name || 'there';
      const reference = x.document_number ? ` (${x.document_number})` : '';
      const subject = x.subject || `${x.title}${reference}`;
      const body = `Hi ${recipient},\n\nPlease find attached ${x.title}${reference}.\n\nThe PDF has been downloaded and is ready to attach to this email.\n\nRegards,\n${company}`;
      setTimeout(() => {
        window.location.href = `mailto:${encodeURIComponent(x.recipient_email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }, 250);
      setMsg('PDF downloaded. Your email application is opening for the recipient.');
    } catch (e) { setMsg(e.message); } finally { setBusy(false); }
  };

  return <section className="dashBody standalonePage">
    <div className="pageHeading"><div><div className="eyebrow">F5 · Standalone documents</div><h1>Company Documents</h1><p>Create general letters, notices, warnings, confirmations, certificates and other independent company documents.</p></div><button className="commandButton large" onClick={() => setForm(blank())}><Add24Regular />New Document</button></div>
    {msg && <div className={msg.includes('downloaded') || msg.includes('finalized') || msg.includes('saved') || msg.includes('opening') ? 'clientNotice success' : 'clientNotice'}>{msg}</div>}
    <div className="documentGrid">{rows.map((x) => <article className="documentCard" key={x.id}><div><span className={'moduleState ' + x.status}>{x.status}</span><small>{x.document_type} · {String(x.document_date).slice(0, 10)}</small><h3>{x.title}</h3><p>{x.recipient_company || x.recipient_name || 'Internal document'}</p></div><div className="cardActions"><button onClick={() => setPreview(x)}>Preview</button><button disabled={busy} onClick={() => downloadPdf(x)}>PDF</button>{x.recipient_email && <button disabled={busy} onClick={() => emailRecipient(x)}>Email</button>}<button onClick={() => edit(x)}>Edit</button>{x.status === 'draft' && <button disabled={busy} onClick={() => finalize(x)}>Finalize</button>}</div></article>)}{!rows.length && <div className="emptyClients"><h2>No company documents yet</h2></div>}</div>
    {form && <div className="modalBackdrop"><div className="clientModal documentModal"><div className="modalHeader"><h2>{form.id ? 'Edit Document' : 'New Document'}</h2><button className="iconBtn" onClick={() => setForm(null)}>×</button></div><div className="modalBody"><div className="three"><S label="Type" value={form.documentType} onChange={(e) => setForm((x) => ({ ...x, documentType: e.target.value }))}>{setup.documentTypes.map((x) => <option key={x}>{x}</option>)}</S><F label="Document number" value={form.documentNumber} onChange={(e) => setForm((x) => ({ ...x, documentNumber: e.target.value }))}/><F label="Date" type="date" value={form.documentDate} onChange={(e) => setForm((x) => ({ ...x, documentDate: e.target.value }))}/></div><F label="Title" value={form.title} onChange={(e) => setForm((x) => ({ ...x, title: e.target.value }))}/><div className="two"><F label="Recipient name" value={form.recipientName} onChange={(e) => setForm((x) => ({ ...x, recipientName: e.target.value }))}/><F label="Recipient company" value={form.recipientCompany} onChange={(e) => setForm((x) => ({ ...x, recipientCompany: e.target.value }))}/></div><div className="two"><F label="Recipient email" type="email" value={form.recipientEmail} onChange={(e) => setForm((x) => ({ ...x, recipientEmail: e.target.value }))}/><F label="Subject" value={form.subject} onChange={(e) => setForm((x) => ({ ...x, subject: e.target.value }))}/></div><label className="field"><span>Recipient address</span><textarea rows="3" value={form.recipientAddress} onChange={(e) => setForm((x) => ({ ...x, recipientAddress: e.target.value }))}/></label><label className="field"><span>Document content</span><textarea className="documentBodyInput" rows="14" value={form.plainTextContent} onChange={(e) => setForm((x) => ({ ...x, plainTextContent: e.target.value }))}/></label><div className="two"><label className="field"><span>Footer</span><textarea rows="3" value={form.footer} onChange={(e) => setForm((x) => ({ ...x, footer: e.target.value }))}/></label><label className="field"><span>Internal notes</span><textarea rows="3" value={form.notes} onChange={(e) => setForm((x) => ({ ...x, notes: e.target.value }))}/></label></div></div><div className="modalFooter"><button className="secondaryButton compact" onClick={() => setForm(null)}>Cancel</button><button className="commandButton large" disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save Document'}</button></div></div></div>}
    {preview && <div className="modalBackdrop"><div className="clientModal documentPreviewModal"><div className="modalHeader"><div><div className="modalEyebrow">F5 · Company document</div><h2>Document Preview</h2></div><button className="iconBtn" onClick={() => setPreview(null)}>×</button></div><article className="companyDocumentPreview"><header><div><b>{preview.branding_snapshot?.invoice_display_name || preview.branding_snapshot?.legal_name || preview.branding_snapshot?.trading_name || setup.business?.legal_name || 'Company'}</b><span>{preview.branding_snapshot?.website || setup.business?.website || ''}</span></div><div><small>{preview.document_type}</small><strong>{preview.document_number || 'Draft'}</strong></div></header><div className="documentMeta"><span>{String(preview.document_date).slice(0, 10)}</span><b>{preview.title}</b><span>{preview.subject || ''}</span></div>{(preview.recipient_name || preview.recipient_company) && <div className="recipientBlock"><small>TO</small><b>{preview.recipient_name}</b><span>{preview.recipient_company}</span>{preview.recipient_email && <span>{preview.recipient_email}</span>}<span>{preview.recipient_address}</span></div>}<div className="documentContent">{preview.plain_text_content || 'No content entered.'}</div>{preview.footer && <footer>{preview.footer}</footer>}</article><div className="modalFooter companyDocumentCommands"><button className="secondaryButton compact" disabled={busy} onClick={() => downloadPdf(preview)}>Download PDF</button>{preview.recipient_email && <button className="secondaryButton compact" disabled={busy} onClick={() => emailRecipient(preview)}>Email Recipient</button>}<button className="secondaryButton compact" onClick={() => window.print()}>Print</button><button className="commandButton large" onClick={() => setPreview(null)}>Close</button></div></div></div>}
  </section>;
}
