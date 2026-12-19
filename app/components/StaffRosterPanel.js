"use client";

import { useEffect, useMemo, useState } from "react";
import { Add24Regular, Calendar24Regular, People24Regular } from "@fluentui/react-icons";

const today = () => new Date().toISOString().slice(0, 10);
const weekStart = () => {
  const d = new Date();
  const day = d.getDay() || 7;
  d.setDate(d.getDate() - day + 1);
  return d.toISOString().slice(0, 10);
};
const addDays = (value, days) => {
  const d = new Date(`${value}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};
const clean = (value) => value === "" ? null : value;
const hours = (minutes) => `${(Number(minutes || 0) / 60).toFixed(2)} h`;

const Field = ({ label, ...props }) => (
  <label className="field"><span>{label}</span><input {...props} /></label>
);
const Select = ({ label, children, ...props }) => (
  <label className="field"><span>{label}</span><select {...props}>{children}</select></label>
);

export default function StaffRosterPanel({ token, businessId, api }) {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  const [tab, setTab] = useState("staff");
  const [setup, setSetup] = useState({ staff: [], employmentTypes: [], attendanceStatuses: [] });
  const [staff, setStaff] = useState([]);
  const [roster, setRoster] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [timesheets, setTimesheets] = useState({ entries: [], summaries: [] });
  const [stats, setStats] = useState({ active_staff: 0, scheduled_today: 0, present_today: 0, away_today: 0 });
  const [from, setFrom] = useState(weekStart());
  const [to, setTo] = useState(() => addDays(weekStart(), 6));
  const [staffFilter, setStaffFilter] = useState("");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [modal, setModal] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});

  const request = (path, method = "GET", body) => api(path, method, body, token);
  const activeStaff = useMemo(() => setup.staff.filter((x) => x.status === "active"), [setup.staff]);

  const blankStaff = () => ({ staffNumber: "", firstName: "", lastName: "", jobTitle: "", department: "", email: "", phone: "", startDate: today(), endDate: "", employmentType: "full_time", normalHoursPerWeek: 40, status: "active", notes: "" });
  const blankRoster = () => ({ staffMemberId: staffFilter || activeStaff[0]?.id || "", rosterDate: today(), scheduledStart: "08:00", scheduledEnd: "17:00", breakMinutes: 60, shiftLabel: "Day shift", workLocation: "", roleLabel: "", status: "scheduled", notes: "" });
  const blankAttendance = (shift = null) => ({ staffMemberId: shift?.staff_member_id || staffFilter || activeStaff[0]?.id || "", rosterEntryId: shift?.id || "", attendanceDate: shift ? String(shift.roster_date).slice(0, 10) : today(), attendanceStatus: "present", actualStart: shift?.scheduled_start?.slice(0, 5) || "08:00", actualEnd: shift?.scheduled_end?.slice(0, 5) || "17:00", breakMinutes: Number(shift?.break_minutes || 60), regularMinutes: "", overtimeMinutes: "", notes: "" });

  async function loadAll() {
    if (!token || !businessId) return;
    setBusy(true); setMessage("");
    try {
      const staffQuery = `/api/businesses/${businessId}/staff?status=all&q=${encodeURIComponent(search)}`;
      const filter = `from=${from}&to=${to}&staffId=${staffFilter}`;
      const [s, people, shifts, att, time, dashboard] = await Promise.all([
        request(`/api/businesses/${businessId}/staff-roster/setup`),
        request(staffQuery),
        request(`/api/businesses/${businessId}/roster?${filter}`),
        request(`/api/businesses/${businessId}/attendance?${filter}`),
        request(`/api/businesses/${businessId}/timesheets?${filter}`),
        request(`/api/businesses/${businessId}/staff-dashboard?date=${today()}`),
      ]);
      setSetup(s); setStaff(people.staff || []); setRoster(shifts.rosterEntries || []);
      setAttendance(att.attendanceEntries || []); setTimesheets(time); setStats(dashboard.stats || {});
    } catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }

  useEffect(() => { loadAll(); }, [businessId]);

  const openStaff = (row = null) => {
    setEditingId(row?.id || null);
    setForm(row ? { staffNumber: row.staff_number || "", firstName: row.first_name || "", lastName: row.last_name || "", jobTitle: row.job_title || "", department: row.department || "", email: row.email || "", phone: row.phone || "", startDate: row.start_date ? String(row.start_date).slice(0, 10) : "", endDate: row.end_date ? String(row.end_date).slice(0, 10) : "", employmentType: row.employment_type || "full_time", normalHoursPerWeek: row.normal_hours_per_week ?? "", status: row.status || "active", notes: row.notes || "" } : blankStaff());
    setModal("staff");
  };
  const openRoster = (row = null) => {
    setEditingId(row?.id || null);
    setForm(row ? { staffMemberId: row.staff_member_id, rosterDate: String(row.roster_date).slice(0, 10), scheduledStart: row.scheduled_start?.slice(0, 5) || "", scheduledEnd: row.scheduled_end?.slice(0, 5) || "", breakMinutes: Number(row.break_minutes || 0), shiftLabel: row.shift_label || "", workLocation: row.work_location || "", roleLabel: row.role_label || "", status: row.status, notes: row.notes || "" } : blankRoster());
    setModal("roster");
  };
  const openAttendance = (row = null, shift = null) => {
    setEditingId(row?.id || null);
    setForm(row ? { staffMemberId: row.staff_member_id, rosterEntryId: row.roster_entry_id || "", attendanceDate: String(row.attendance_date).slice(0, 10), attendanceStatus: row.attendance_status, actualStart: row.actual_start?.slice(0, 5) || "", actualEnd: row.actual_end?.slice(0, 5) || "", breakMinutes: Number(row.break_minutes || 0), regularMinutes: Number(row.regular_minutes || 0), overtimeMinutes: Number(row.overtime_minutes || 0), notes: row.notes || "" } : blankAttendance(shift));
    setModal("attendance");
  };

  async function save() {
    setBusy(true); setMessage("");
    try {
      let path, payload;
      if (modal === "staff") {
        path = `/api/businesses/${businessId}/staff${editingId ? `/${editingId}` : ""}`;
        payload = { ...form, staffNumber: clean(form.staffNumber), jobTitle: clean(form.jobTitle), department: clean(form.department), email: clean(form.email), phone: clean(form.phone), startDate: clean(form.startDate), endDate: clean(form.endDate), normalHoursPerWeek: form.normalHoursPerWeek === "" ? null : Number(form.normalHoursPerWeek), notes: clean(form.notes) };
      } else if (modal === "roster") {
        path = `/api/businesses/${businessId}/roster${editingId ? `/${editingId}` : ""}`;
        payload = { ...form, scheduledStart: clean(form.scheduledStart), scheduledEnd: clean(form.scheduledEnd), breakMinutes: Number(form.breakMinutes || 0), shiftLabel: clean(form.shiftLabel), workLocation: clean(form.workLocation), roleLabel: clean(form.roleLabel), notes: clean(form.notes) };
      } else {
        path = `/api/businesses/${businessId}/attendance${editingId ? `/${editingId}` : ""}`;
        payload = { ...form, rosterEntryId: clean(form.rosterEntryId), actualStart: clean(form.actualStart), actualEnd: clean(form.actualEnd), breakMinutes: Number(form.breakMinutes || 0), regularMinutes: form.regularMinutes === "" ? null : Number(form.regularMinutes), overtimeMinutes: form.overtimeMinutes === "" ? null : Number(form.overtimeMinutes), notes: clean(form.notes) };
      }
      await request(path, editingId ? "PUT" : "POST", payload);
      setModal(null); setEditingId(null); await loadAll(); setMessage("Saved successfully.");
    } catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }

  async function remove(kind, id) {
    if (!window.confirm(`Delete this ${kind} record?`)) return;
    setBusy(true);
    try { await request(`/api/businesses/${businessId}/${kind}/${id}`, "DELETE"); await loadAll(); }
    catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }

  const setThisMonth = () => { const d = new Date(); const first = new Date(d.getFullYear(), d.getMonth(), 1, 12); const last = new Date(d.getFullYear(), d.getMonth() + 1, 0, 12); setFrom(first.toISOString().slice(0,10)); setTo(last.toISOString().slice(0,10)); };
  async function downloadRosterPdf() {
    if (!from || !to) return setMessage("Choose both From and To dates first.");
    setBusy(true); setMessage("");
    try {
      const response = await fetch(`${API}/api/businesses/${businessId}/roster/report.pdf?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&staffId=${encodeURIComponent(staffFilter)}`, { headers: { Authorization: `Bearer ${token}` } });
      if (!response.ok) { const data = await response.json().catch(() => ({})); throw new Error(data.error || "Roster report PDF download failed"); }
      const blob = await response.blob(), url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = `staff-roster-${from}-to-${to}.pdf`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
      setMessage("Roster report PDF downloaded successfully.");
    } catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }
  const attendanceTotals = useMemo(() => attendance.reduce((a,x) => { a.total += 1; a[x.attendance_status] = (a[x.attendance_status] || 0) + 1; a.regular += Number(x.regular_minutes || 0); a.overtime += Number(x.overtime_minutes || 0); return a; }, {total:0,present:0,absent:0,leave:0,sick:0,off:0,holiday:0,other:0,regular:0,overtime:0}), [attendance]);
  const patch = (key, value) => setForm((x) => ({ ...x, [key]: value }));
  const modalTitle = modal === "staff" ? `${editingId ? "Edit" : "New"} staff member` : modal === "roster" ? `${editingId ? "Edit" : "New"} roster shift` : `${editingId ? "Edit" : "Capture"} attendance`;

  return <section className="dashBody staffRosterPage">
    <div className="pageHeading"><div><div className="eyebrow">Set F1 · Workforce administration</div><h1>Roster, Attendance & Timesheets</h1><p>Manage staff schedules and actual worked time independently from invoicing and payroll.</p></div><div className="staffHeadingActions"><button className="secondaryButton compact" disabled={busy} onClick={downloadRosterPdf}>Download Roster PDF</button><button className="secondaryButton compact" onClick={() => openRoster()}><Calendar24Regular /> Add Shift</button><button className="commandButton large" onClick={() => openStaff()}><Add24Regular /> Add Staff</button></div></div>
    {message && <div className={message.includes("successfully") ? "clientNotice success" : "clientNotice"}>{message}</div>}
    <div className="staffStats"><div><span>Active staff</span><strong>{stats.active_staff || 0}</strong></div><div><span>Scheduled today</span><strong>{stats.scheduled_today || 0}</strong></div><div><span>Present today</span><strong>{stats.present_today || 0}</strong></div><div><span>Away today</span><strong>{stats.away_today || 0}</strong></div></div>
    <div className="staffTabs">{[["staff","Staff"],["roster","Roster"],["attendance","Attendance"],["timesheets","Timesheets"]].map(([key,label]) => <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>{label}</button>)}</div>
    <div className="staffFilters"><Field label="From" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /><Field label="To" type="date" value={to} onChange={(e) => setTo(e.target.value)} /><Select label="Staff member" value={staffFilter} onChange={(e) => setStaffFilter(e.target.value)}><option value="">All staff</option>{setup.staff.map((x) => <option key={x.id} value={x.id}>{x.first_name} {x.last_name}</option>)}</Select><button className="secondaryButton compact" type="button" onClick={setThisMonth}>This month</button><button className="secondaryButton compact" disabled={busy} onClick={loadAll}>Apply filters</button></div>

    {tab === "staff" && <><div className="staffSearch"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search staff, role or department" onKeyDown={(e) => e.key === "Enter" && loadAll()} /><button onClick={loadAll}>Search</button></div><div className="staffList">{!staff.length ? <div className="emptyClients"><People24Regular /><h2>No staff records yet</h2><p>Add employees without creating application login accounts for them.</p></div> : staff.map((x) => <button className="staffRow" key={x.id} onClick={() => openStaff(x)}><div className="staffAvatar">{x.first_name?.[0]}{x.last_name?.[0]}</div><div><b>{x.display_name}</b><span>{x.staff_number || "No staff number"}</span></div><div><b>{x.job_title || "No job title"}</b><span>{x.department || "No department"}</span></div><span className={`staffState ${x.status}`}>{x.status}</span></button>)}</div></>}

    {tab === "roster" && <div className="workforceCards">{!roster.length ? <div className="emptyClients"><h2>No shifts in this period</h2><p>Add a roster shift or change the selected dates.</p></div> : roster.map((x) => <article className="workforceCard" key={x.id}><div><small>{String(x.roster_date).slice(0,10)}</small><b>{x.staff_name}</b><span>{x.shift_label || x.role_label || "Scheduled shift"}</span></div><div><b>{x.scheduled_start?.slice(0,5) || "—"} to {x.scheduled_end?.slice(0,5) || "—"}</b><span>{x.break_minutes} min break · {x.work_location || "No location"}</span></div><span className={`staffState ${x.status}`}>{x.status}</span><div className="workforceActions"><button onClick={() => openRoster(x)}>Edit</button>{!x.attendance_id && <button onClick={() => openAttendance(null,x)}>Attendance</button>}{!x.attendance_id && <button className="dangerText" onClick={() => remove("roster",x.id)}>Delete</button>}</div></article>)}</div>}

    {tab === "attendance" && <div className="workforceCards"><button className="secondaryButton addAttendance" onClick={() => openAttendance()}>+ Capture unrostered attendance</button>{!attendance.length ? <div className="emptyClients"><h2>No attendance in this period</h2><p>Capture actual time from a roster shift or as an unrostered record.</p></div> : attendance.map((x) => <article className="workforceCard" key={x.id}><div><small>{String(x.attendance_date).slice(0,10)}</small><b>{x.staff_name}</b><span>{x.attendance_status}</span></div><div><b>{x.actual_start?.slice(0,5) || "—"} to {x.actual_end?.slice(0,5) || "—"}</b><span>{hours(Number(x.regular_minutes)+Number(x.overtime_minutes))} total</span></div><div><b>{hours(x.regular_minutes)}</b><span>{hours(x.overtime_minutes)} overtime</span></div><div className="workforceActions"><button onClick={() => openAttendance(x)}>Edit</button><button className="dangerText" onClick={() => remove("attendance",x.id)}>Delete</button></div></article>)}</div>}

    {tab === "timesheets" && <div className="timesheetGrid"><div className="timesheetSummary">{timesheets.summaries?.map((x) => <article key={x.staff_member_id}><span>{x.first_name} {x.last_name}</span><strong>{x.total_hours} h</strong><small>{x.regular_hours} regular · {x.overtime_hours} overtime · {x.day_count} days</small></article>)}</div><div className="timesheetEntries">{timesheets.entries?.map((x) => <div key={x.attendance_id}><span>{String(x.attendance_date).slice(0,10)}</span><b>{x.first_name} {x.last_name}</b><span>{x.actual_start?.slice(0,5) || "—"} to {x.actual_end?.slice(0,5) || "—"}</span><strong>{x.total_hours} h</strong></div>)}</div></div>}

    {modal && <div className="modalBackdrop"><div className="clientModal staffModal"><div className="modalHeader"><div><div className="modalEyebrow">F1 Workforce</div><h2>{modalTitle}</h2></div><button className="iconBtn" onClick={() => setModal(null)}>×</button></div><div className="modalBody">
      {modal === "staff" && <><div className="two"><Field label="First name" value={form.firstName || ""} onChange={(e) => patch("firstName",e.target.value)} /><Field label="Last name" value={form.lastName || ""} onChange={(e) => patch("lastName",e.target.value)} /></div><div className="two"><Field label="Staff number" value={form.staffNumber || ""} onChange={(e) => patch("staffNumber",e.target.value)} /><Field label="Job title" value={form.jobTitle || ""} onChange={(e) => patch("jobTitle",e.target.value)} /></div><div className="two"><Field label="Department" value={form.department || ""} onChange={(e) => patch("department",e.target.value)} /><Select label="Employment type" value={form.employmentType || "full_time"} onChange={(e) => patch("employmentType",e.target.value)}>{["full_time","part_time","casual","contract","temporary","other"].map((x) => <option key={x} value={x}>{x.replaceAll("_"," ")}</option>)}</Select></div><div className="two"><Field label="Email" type="email" value={form.email || ""} onChange={(e) => patch("email",e.target.value)} /><Field label="Phone" value={form.phone || ""} onChange={(e) => patch("phone",e.target.value)} /></div><div className="three"><Field label="Start date" type="date" value={form.startDate || ""} onChange={(e) => patch("startDate",e.target.value)} /><Field label="End date" type="date" value={form.endDate || ""} onChange={(e) => patch("endDate",e.target.value)} /><Field label="Normal hours/week" type="number" min="0" max="168" value={form.normalHoursPerWeek ?? ""} onChange={(e) => patch("normalHoursPerWeek",e.target.value)} /></div><Select label="Status" value={form.status || "active"} onChange={(e) => patch("status",e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></Select></>}
      {modal === "roster" && <><Select label="Staff member" value={form.staffMemberId || ""} onChange={(e) => patch("staffMemberId",e.target.value)}><option value="">Select staff</option>{activeStaff.map((x) => <option key={x.id} value={x.id}>{x.first_name} {x.last_name}</option>)}</Select><div className="three"><Field label="Date" type="date" value={form.rosterDate || ""} onChange={(e) => patch("rosterDate",e.target.value)} /><Field label="Start" type="time" value={form.scheduledStart || ""} onChange={(e) => patch("scheduledStart",e.target.value)} /><Field label="End" type="time" value={form.scheduledEnd || ""} onChange={(e) => patch("scheduledEnd",e.target.value)} /></div><div className="two"><Field label="Break (minutes)" type="number" min="0" value={form.breakMinutes ?? 0} onChange={(e) => patch("breakMinutes",e.target.value)} /><Field label="Shift label" value={form.shiftLabel || ""} onChange={(e) => patch("shiftLabel",e.target.value)} /></div><div className="two"><Field label="Location" value={form.workLocation || ""} onChange={(e) => patch("workLocation",e.target.value)} /><Field label="Role on shift" value={form.roleLabel || ""} onChange={(e) => patch("roleLabel",e.target.value)} /></div></>}
      {modal === "attendance" && <><Select label="Staff member" value={form.staffMemberId || ""} onChange={(e) => patch("staffMemberId",e.target.value)}><option value="">Select staff</option>{activeStaff.map((x) => <option key={x.id} value={x.id}>{x.first_name} {x.last_name}</option>)}</Select><div className="two"><Field label="Date" type="date" value={form.attendanceDate || ""} onChange={(e) => patch("attendanceDate",e.target.value)} /><Select label="Status" value={form.attendanceStatus || "present"} onChange={(e) => patch("attendanceStatus",e.target.value)}>{["present","absent","leave","sick","off","holiday","other"].map((x) => <option key={x} value={x}>{x}</option>)}</Select></div><div className="three"><Field label="Actual start" type="time" value={form.actualStart || ""} onChange={(e) => patch("actualStart",e.target.value)} /><Field label="Actual end" type="time" value={form.actualEnd || ""} onChange={(e) => patch("actualEnd",e.target.value)} /><Field label="Break (minutes)" type="number" min="0" value={form.breakMinutes ?? 0} onChange={(e) => patch("breakMinutes",e.target.value)} /></div><p className="staffHint">Leave regular and overtime minutes blank for automatic calculation from the actual and rostered times.</p><div className="two"><Field label="Regular minutes override" type="number" min="0" value={form.regularMinutes ?? ""} onChange={(e) => patch("regularMinutes",e.target.value)} /><Field label="Overtime minutes override" type="number" min="0" value={form.overtimeMinutes ?? ""} onChange={(e) => patch("overtimeMinutes",e.target.value)} /></div></>}
      <label className="field"><span>Notes</span><textarea rows="3" value={form.notes || ""} onChange={(e) => patch("notes",e.target.value)} /></label>
    </div><div className="modalFooter"><button className="secondaryButton compact" onClick={() => setModal(null)}>Cancel</button><button className="commandButton large" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save"}</button></div></div></div>}
  </section>;
}
