import React, { useState, useEffect } from "react";

function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [filterStatus, setFilterStatus] = useState(""); // empty string = All

  const [searchPassport, setSearchPassport] = useState("");
  const [selectedApp, setSelectedApp] = useState(null);

  const fetchApplications = async () => {
    const token = localStorage.getItem("jwt");
    let url = `http://localhost/mrJonas/backend/public/index.php/application?action=admin_list`;
    const params = [];
    if (filterStatus) params.push(`status=${filterStatus}`);
    if (searchPassport) params.push(`passport_number=${searchPassport}`);
    if (params.length > 0) url += "&" + params.join("&");

    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    if (data.applications) setApplications(data.applications);
  };

  useEffect(() => {
    (async () => {
      await fetchApplications();
    })();
  }, [filterStatus]);

  const updateStatus = async (application_id, status, comments) => {
    const token = localStorage.getItem("jwt");
    const res = await fetch(
      "http://localhost/mrJonas/backend/public/index.php/application?action=admin_update",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ application_id, status, comments }),
      }
    );
    const data = await res.json();

    alert(data.message || data.error);
    fetchApplications();
    setSelectedApp(null);
  };
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-[#00731D] mb-6">Admin Dashboard</h1>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">

          <div>
            <label className="block text-sm text-gray-500 mb-1">
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">All</option>
              <option value="Submitted">Submitted</option>
              <option value="under_review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm text-gray-500 mb-1">
              Passport Number
            </label>
            <input
              type="text"
              placeholder="Search by passport number"
              value={searchPassport}
              onChange={(e) => setSearchPassport(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <button
            onClick={fetchApplications}
            className="bg-[#00731D] text-white px-4 py-2 rounded hover:bg-[#35ff69] h-[42px]"
          >
            Search
          </button>
        </div>
      </div>


      {/* Summary counter*/}
      <div className="mb-4 text-sm text-gray-600">
        Showing <span className="font-semibold">{applications.length}</span> applications
        {filterStatus && (
          <span className="ml-2">
            • Status: <span className="font-medium">{filterStatus}</span>
          </span>
        )}
        {searchPassport && (
          <span className="ml-2">
            • Passport: <span className="font-medium">{searchPassport}</span>
          </span>
        )}
      </div>



      {/* Applications Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Application ID</th>
              <th className="px-4 py-3 text-left font-medium">Applicant</th>
              <th className="px-4 py-3 text-left font-medium">Passport Number</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {applications.map((app) => (
              <tr
                key={app.application_id}
                className="hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3 font-medium">
                  #{app.application_id}
                </td>

                <td className="px-4 py-3">
                  {app.surname} {app.other_names}
                </td>

                <td className="px-4 py-3">
                  {app.passport_number}
                </td>

                <td className="px-4 py-3">
                  <span className="inline-block px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                    {app.status}
                  </span>
                </td>

                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setSelectedApp(app)}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      {/* model */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h2 className="text-xl font-bold">
                  Application #{selectedApp.application_id}
                </h2>
                <p className="text-sm text-gray-500">
                  Submitted on {selectedApp.submitted_at}
                </p>
              </div>

              <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                {selectedApp.status}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">

              {/* Section helper */}
              {[
                {
                  title: "Personal Information",
                  fields: [
                    ["Surname", selectedApp.surname],
                    ["Other Names", selectedApp.other_names],
                    ["Age", selectedApp.age],
                    ["Date of Birth", selectedApp.dob],
                    ["Marital Status", selectedApp.marital_status],
                    ["Occupation", selectedApp.occupation],
                    ["Height", selectedApp.height],
                    ["Eye Color", selectedApp.eye_color],
                    ["Current Address", selectedApp.current_address],
                  ],
                },
                {
                  title: "Passport & Service",
                  fields: [
                    ["Passport Number", selectedApp.passport_number],
                    ["Passport Type", selectedApp.passport_type],
                    ["Service Option", selectedApp.service_option],
                    ["Comments", selectedApp.comments || "None"],
                  ],
                },
                {
                  title: "Partner Information",
                  fields: [
                    ["Partner Name", selectedApp.partner_name || "—"],
                    ["Partner Nationality", selectedApp.partner_nationality || "—"],
                  ],
                },
                {
                  title: "Travel Information",
                  fields: [
                    ["Travel Purpose", selectedApp.travel_purpose],
                    ["Travel Date", selectedApp.travel_date],
                    ["National Status", selectedApp.national_status],
                  ],
                },
                {
                  title: "Payment Information",
                  fields: [
                    ["Amount", selectedApp.amount],
                    ["Payment Method", selectedApp.payment_method],
                    ["Mobile Number", selectedApp.mobile_number],
                    ["Mobile Provider", selectedApp.mobile_provider],
                    ["Bank Name", selectedApp.bank_name || "—"],
                    ["Account Number", selectedApp.account_number || "—"],
                    ["Transaction ID", selectedApp.transaction_id],
                    ["Payment Success", selectedApp.payment_success ? "Yes" : "No"],
                  ],
                },
              ].map((section, idx) => (
                <div key={idx} className="bg-gray-50 rounded-lg p-5">
                  <h3 className="text-lg font-semibold mb-4">
                    {section.title}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {section.fields.map(([label, value], i) => (
                      <div key={i}>
                        <p className="text-sm text-gray-500">{label}</p>
                        <p className="font-medium text-gray-900 wrap-break-word">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Documents */}
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="text-lg font-semibold mb-4">Documents</h3>

                {selectedApp.documents.length === 0 ? (
                  <p className="text-gray-500">No documents uploaded.</p>
                ) : (
                  <ul className="space-y-3">
                    {selectedApp.documents.map((doc, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between bg-white border rounded-lg p-3"
                      >
                        <span className="truncate">{doc.file_name}</span>

                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              window.open(
                                `http://localhost/mrJonas/backend/${doc.file_path}`,
                                "_blank"
                              )
                            }
                            className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                          >
                            Preview
                          </button>

                          <a
                            href={`http://localhost/mrJonas/backend/${doc.file_path}`}
                            download
                            className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                          >
                            Download
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Actions */}
              <div className="border-t pt-6 space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <select
                    value={selectedApp.status}
                    onChange={(e) =>
                      setSelectedApp({ ...selectedApp, status: e.target.value })
                    }
                    className="border px-4 py-2 rounded"
                  >
                    <option value="Submitted">Submitted</option>
                    <option value="under_review">Under Review</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <textarea
                    placeholder="Enter comments (required if rejected)"
                    value={selectedApp.comments || ""}
                    onChange={(e) =>
                      setSelectedApp({ ...selectedApp, comments: e.target.value })
                    }
                    rows={3}
                    className="border px-4 py-2 rounded w-full"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setSelectedApp(null)}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                  >
                    Close
                  </button>

                  <button
                    onClick={() => {
                      if (selectedApp.status === "Rejected" && !selectedApp.comments) {
                        alert("Please provide a rejection reason.");
                        return;
                      }
                      updateStatus(
                        selectedApp.application_id,
                        selectedApp.status,
                        selectedApp.comments
                      );
                    }}
                    className="bg-[#00731D] text-white px-5 py-2 rounded hover:bg-[#35ff69]"
                  >
                    Update Application
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}


    </div>
  );
}

export default AdminDashboard;
