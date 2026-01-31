"use client";
import { useEffect, useState } from "react";

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetch("/api/admin/leads")
      .then(res => res.json())
      .then(setLeads);
  }, []);

  async function deleteLead(id) {
    await fetch("/api/admin/leads", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    setLeads(leads.filter(l => l._id !== id));
  }

  return (
    <div>
      <h1 className="text-2xl mb-6">Client Leads</h1>

      <div className="space-y-4">
        {leads.map(lead => (
          <div key={lead._id} className="bg-zinc-900 p-4 rounded-lg">
            <p><b>{lead.name}</b> ({lead.email})</p>
            <p>{lead.service} • {lead.budget}</p>
            <button
              onClick={() => deleteLead(lead._id)}
              className="mt-2 text-red-400"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
