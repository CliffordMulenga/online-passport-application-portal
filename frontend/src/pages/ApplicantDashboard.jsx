import React, { useState, useEffect } from "react";

function ApplicantDashboard() {
  const [view, setView] = useState("menu"); // menu | wizard | status
  const [step, setStep] = useState(1);
  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState({
    age: "",
    passportType: "",
    serviceOption: "",
    surname: "",
    otherNames: "",
    dob: "",
    maritalStatus: "",
    occupation: "",
    height: "",
    eyeColor: "",
    currentAddress: "",
    partnerName: "",
    partnerNationality: "",
    travelPurpose: "",
    travelDate: "",
    documentsPdf: null,
    docNRC: null,
    docBirthCert: null,
    docPhoto: null,
    nationalStatus: "",
    amount: 0,
    paymentMethod: "",
    mobileNumber: "",
    mobileProvider: "",
    bankName: "",
    accountNumber: "",
    transactionId: "",
    paymentSuccess: false,
  });

  useEffect(() => {
    if (view === "menu") {
      const fetchApplications = async () => {
        const token = localStorage.getItem("jwt");
        if (!token) return;
        const res = await fetch(
          "http://localhost/mrJonas/backend/public/index.php/application?action=status",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        if (data.applications) {
          setApplications(data.applications);
        }
      };
      fetchApplications();
    }
  }, [view]);


  const calculateAmount = (passportType, serviceOption) => {
    let base = passportType === "32" ? 300 : passportType === "48" ? 500 : 0;
    let express = serviceOption === "express" ? 200 : 0;
    return base + express;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedForm = { ...formData, [name]: value };

    if (name === "passportType" || name === "serviceOption") {
      updatedForm.amount = calculateAmount(
        name === "passportType" ? value : updatedForm.passportType,
        name === "serviceOption" ? value : updatedForm.serviceOption
      );
    }

    setFormData(updatedForm);
  };

  const handleFileChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.files[0] });

  const nextStep = () => {
    if (step === 2 && formData.maritalStatus === "single") {
      setStep(4);
    } else {
      setStep(step + 1);
    }
  };
  const prevStep = () => setStep(step - 1);

  const mapApplicationToForm = (app) => ({
    age: app.age || "",
    passportType: app.passport_type || "",
    serviceOption: app.service_option || "",
    surname: app.surname || "",
    otherNames: app.other_names || "",
    dob: app.dob || "",
    maritalStatus: app.marital_status || "",
    occupation: app.occupation || "",
    height: app.height || "",
    eyeColor: app.eye_color || "",
    currentAddress: app.current_address || "",
    partnerName: app.partner_name || "",
    partnerNationality: app.partner_nationality || "",
    travelPurpose: app.travel_purpose || "",
    travelDate: app.travel_date || "",
    documentsPdf: null,
    docNRC: null,
    docBirthCert: null,
    docPhoto: null,
    nationalStatus: app.national_status || "",
    amount: app.amount ? Number(app.amount) : 0,
    paymentMethod: app.payment_method || "",
    mobileNumber: app.mobile_number || "",
    mobileProvider: app.mobile_provider || "",
    bankName: app.bank_name || "",
    accountNumber: app.account_number || "",
    transactionId: app.transaction_id || "",
    paymentSuccess: Boolean(Number(app.payment_success || 0)),
  });

  return (
    <div className="min-h-screen bg-linear-to-b from-[#f4faf6] via-[#f9f9f9] to-[#ffffff] px-4 py-6 sm:px-6 lg:px-10" style={{ fontFamily: "Montserrat, sans-serif" }}>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0c2f1a] mb-6">Applicant Dashboard</h1>

      {/* Menu */}
      {view === "menu" && (
        <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">

          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Application Dashboard
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Start a new application or track an existing one.
            </p>
          </div>

          {applications.length === 0 ? (
            <button
              onClick={() => {
                setView("wizard");
                setStep(1);
              }}
              className="w-full rounded-xl bg-[#00731D] py-3 font-semibold text-white transition hover:bg-[#169a3b]"
            >
              Create New Application
            </button>
          ) : (
            <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-900">
              You already have an application on record. You can check its status below or resubmit if it was rejected.
            </div>
          )}

          <button
            onClick={async () => {
              const token = localStorage.getItem("jwt");
              const res = await fetch(
                "http://localhost/mrJonas/backend/public/index.php/application?action=status",
                { headers: { Authorization: `Bearer ${token}` } }
              );
              const data = await res.json();
              if (data.applications) {
                setApplications(data.applications);
                setView("status");
              } else {
                alert(data.message || "No application found");
              }
            }}
            className="w-full rounded-xl border border-[#cfe8d9] bg-[#e9f8ef] py-3 font-semibold text-[#0c2f1a] transition hover:bg-[#d8f4e3]"
          >
            Check Application Status
          </button>

        </div>
      )}


      {/* Status View */}
      {view === "status" && (
        <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">

          <div>
            <h2 className="text-xl font-semibold text-[#00731D]">
              Application Status
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Track the progress of your submitted applications.
            </p>
          </div>

          {applications && applications.length > 0 ? (
            <div className="space-y-6">
              {applications.map((app) => (
                <div
                  key={app.application_id}
                  className="rounded-2xl border border-[#e6efe9] bg-[#fbfdfc] p-5 space-y-4"
                >
                  {/* Header */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Passport Number</p>
                      <p className="font-semibold">{app.passport_number}</p>
                    </div>

                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                      {app.status}
                    </span>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Submitted</p>
                      <p>{app.submitted_at}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Last Updated</p>
                      <p>{app.updated_at}</p>
                    </div>
                  </div>

                  {/* Admin Comment */}
                  {app.comments && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      <span className="font-semibold">Admin Comment:</span> {app.comments}
                    </div>
                  )}

                  {/* Documents */}
                  <div>
                    <p className="font-semibold mb-2">Documents</p>
                    <ul className="space-y-2">
                      {app.documents.map((doc, i) => (
                        <li
                          key={i}
                          className="flex flex-col gap-3 rounded-xl bg-gray-50 px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <span className="text-sm">{doc.file_name}</span>

                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() =>
                                window.open(
                                  `http://localhost/mrJonas/backend/${doc.file_path}`,
                                  "_blank"
                                )
                              }
                              className="rounded-lg bg-blue-600 px-3 py-1 text-sm text-white transition hover:bg-blue-700"
                            >
                              Preview
                            </button>

                            <a
                              href={`http://localhost/mrJonas/backend/${doc.file_path}`}
                              download
                              className="rounded-lg bg-green-600 px-3 py-1 text-sm text-white transition hover:bg-green-700"
                            >
                              Download
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Resubmit */}
                  {app.status === "rejected" && (
                    <div className="pt-4">
                      <button
                        onClick={() => {
                          setView("wizard");
                          setStep(1);
                          setFormData(mapApplicationToForm(app));
                        }}
                        className="rounded-xl bg-[#00731D] px-4 py-2 text-white transition hover:bg-[#169a3b]"
                      >
                        Resubmit Application
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No applications found.</p>
          )}

          <div className="pt-4">
            <button
              onClick={() => setView("menu")}
              className="rounded-xl bg-[#00731D] px-4 py-2 text-white transition hover:bg-[#169a3b]"
            >
              Back to Dashboard
            </button>
          </div>

        </div>
      )}

      {/* Wizard */}
      {view === "wizard" && (
        <>
          {/* Progress */}
          <div className="mb-8 max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-5 sm:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-2">
              <p className="text-sm text-gray-600">
                Step <span className="font-semibold">{step}</span> of 8
              </p>
              <p className="text-sm text-gray-500">
                Application Progress
              </p>
            </div>

            <div className="flex items-center">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-2 mx-1 rounded-full transition-colors ${i + 1 <= step ? "bg-[#00731D]" : "bg-gray-200"
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Step 1: Eligibility */}
          {step === 1 && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">

              <div>
                <h2 className="text-xl font-semibold text-[#00731D]">
                  Step 1: Eligibility & Setup
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Confirm your eligibility and select your passport options.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Age <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full mt-1 rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Passport Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="passportType"
                    value={formData.passportType}
                    onChange={handleChange}
                    className="w-full mt-1 rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="32">32-page (K300)</option>
                    <option value="48">48-page (K500)</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Service Option <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="serviceOption"
                    value={formData.serviceOption}
                    onChange={handleChange}
                    className="w-full mt-1 rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="standard">Standard</option>
                    <option value="express">Express (+K200)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-[#e6efe9] bg-[#f4faf6] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-gray-600 text-sm">
                  Total Application Fee
                </p>
                <p className="text-lg font-semibold text-[#00731D]">
                  K{formData.amount}
                </p>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  disabled
                  className="rounded-xl bg-gray-100 text-gray-400 px-4 py-2 cursor-not-allowed"
                >
                  Back
                </button>

                <button
                  onClick={nextStep}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>

            </div>
          )}


          {/* Step 2: Personal Details */}
          {step === 2 && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">

              <div>
                <h2 className="text-xl font-semibold text-[#00731D]">
                  Step 2: Personal Details
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Enter your personal information exactly as it should appear on your passport.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="surname"
                  placeholder="Surname *"
                  value={formData.surname}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
                <input
                  name="otherNames"
                  placeholder="Other Names *"
                  value={formData.otherNames}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
                <select
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                >
                  <option value="">Marital Status *</option>
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                </select>

                <input
                  name="occupation"
                  placeholder="Occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                />
                <input
                  name="height"
                  placeholder="Height"
                  value={formData.height}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                />
                <input
                  name="eyeColor"
                  placeholder="Eye Color"
                  value={formData.eyeColor}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                />
                <input
                  name="currentAddress"
                  placeholder="Current Address *"
                  value={formData.currentAddress}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={prevStep}
                  className="rounded-xl bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600"
                >
                  Back
                </button>

                <button
                  onClick={nextStep}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>

            </div>
          )}


          {/* Step 3: Partner Information (only if married) */}
          {step === 3 && formData.maritalStatus === "married" && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">

              <div>
                <h2 className="text-xl font-semibold text-[#00731D]">
                  Step 3: Partner Information
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Provide details of your spouse as required for married applicants.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="partnerName"
                  placeholder="Partner's Full Name *"
                  value={formData.partnerName}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
                <input
                  name="partnerNationality"
                  placeholder="Partner's Nationality *"
                  value={formData.partnerNationality}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={prevStep}
                  className="rounded-xl bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600"
                >
                  Back
                </button>
                <button
                  onClick={nextStep}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>

            </div>
          )}



          {/* Step 4: National Status */}
          {step === 4 && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">

              <div>
                <h2 className="text-xl font-semibold text-[#00731D]">
                  Step 4: National Status
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Select your citizenship status as recognised by national law.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  National Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="nationalStatus"
                  value={formData.nationalStatus}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                >
                  <option value="">Select status</option>
                  <option value="birth">Citizen by Birth</option>
                  <option value="descent">Citizen by Descent</option>
                  <option value="registration">
                    Citizen by Registration / Naturalisation
                  </option>
                </select>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={prevStep}
                  className="rounded-xl bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600"
                >
                  Back
                </button>
                <button
                  onClick={nextStep}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>

            </div>
          )}


          {/* Step 5: Travel Information */}
          {step === 5 && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">

              <div>
                <h2 className="text-xl font-semibold text-[#00731D]">
                  Step 5: Travel Information
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Share your intended travel details for record purposes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="travelPurpose"
                  placeholder="Purpose of Travel *"
                  value={formData.travelPurpose}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  className="rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                  required
                />
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={prevStep}
                  className="rounded-xl bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600"
                >
                  Back
                </button>
                <button
                  onClick={nextStep}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>

            </div>
          )}


          {/* Step 6: Document Upload */}
          {step === 6 && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <h2 className="text-xl font-semibold mb-4 text-[#00731D]">
                Step 6: Document Upload
              </h2>
              <p className="text-gray-700 mb-4">
                Please combine all required documents (NRC Copy, Birth Certificate, Passport Photo)
                into a single PDF file and upload it below:
              </p>

              <label className="block mb-4">
                Combined Documents (PDF)*:
                <input
                  type="file"
                  name="documentsPdf"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="w-full rounded-lg border border-gray-200 p-2 mt-1"
                  required
                />
              </label>

              <div className="flex justify-between mt-6">
                <button
                  onClick={prevStep}
                  className="rounded-xl bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600"
                >
                  Back
                </button>
                <button
                  onClick={nextStep}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}



          {/* Step 7: Review */}
          {step === 7 && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <h2 className="text-xl font-semibold mb-4 text-[#00731D]">
                Step 7: Review Application
              </h2>
              <ul className="grid grid-cols-1 gap-2 text-gray-700 mb-6 sm:grid-cols-2">
                <li><strong>Surname:</strong> {formData.surname}</li>
                <li><strong>Other Names:</strong> {formData.otherNames}</li>
                <li><strong>Date of Birth:</strong> {formData.dob}</li>
                <li><strong>Marital Status:</strong> {formData.maritalStatus}</li>
                {formData.maritalStatus === "married" && (
                  <>
                    <li><strong>Partner's Name:</strong> {formData.partnerName}</li>
                    <li><strong>Partner's Nationality:</strong> {formData.partnerNationality}</li>
                  </>
                )}
                <li><strong>Occupation:</strong> {formData.occupation}</li>
                <li><strong>Height:</strong> {formData.height}</li>
                <li><strong>Eye Color:</strong> {formData.eyeColor}</li>
                <li><strong>Current Address:</strong> {formData.currentAddress}</li>
                <li><strong>National Status:</strong> {formData.nationalStatus}</li>
                <li><strong>Travel Purpose:</strong> {formData.travelPurpose}</li>
                <li><strong>Travel Date:</strong> {formData.travelDate}</li>
              </ul>
              <div className="flex justify-between mt-6">
                <button onClick={prevStep} className="rounded-xl bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600">Back</button>
                <button onClick={nextStep} className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed">Proceed to Payment</button>
              </div>
            </div>
          )}

          {/* Step 8: Payment & Submit */}
          {step === 8 && (
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e6efe9] bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <h2 className="text-xl font-semibold mb-4 text-[#00731D]">
                Step 8: Payment & Submit
              </h2>

              {/* Display calculated amount */}
              <p className="text-gray-700 mb-4">
                Total Amount: <strong>K{formData.amount}</strong>
              </p>

              {/* Payment method toggle */}
              <div className="mb-4">
                <label className="mr-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="mobile"
                    checked={formData.paymentMethod === "mobile"}
                    onChange={handleChange}
                  />{" "}
                  Mobile Money
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === "bank"}
                    onChange={handleChange}
                  />{" "}
                  Bank Payment
                </label>
              </div>

              {/* Mobile Money fields */}
              {formData.paymentMethod === "mobile" && (
                <div className="mb-4">
                  <label className="block mb-2">Mobile Number*:</label>
                  <input
                    type="text"
                    name="mobileNumber"
                    value={formData.mobileNumber || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                    required
                  />
                  <label className="block mb-2 mt-4">Provider*:</label>
                  <select
                    name="mobileProvider"
                    value={formData.mobileProvider || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                    required
                  >
                    <option value="">Select Provider</option>
                    <option value="MTN">MTN</option>
                    <option value="Airtel">Airtel</option>
                    <option value="Zamtel">Zamtel</option>
                  </select>
                </div>
              )}

              {/* Bank fields */}
              {formData.paymentMethod === "bank" && (
                <div className="mb-4">
                  <label className="block mb-2">Bank Name*:</label>
                  <input
                    type="text"
                    name="bankName"
                    value={formData.bankName || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                    required
                  />
                  <label className="block mb-2 mt-4">Account Number*:</label>
                  <input
                    type="text"
                    name="accountNumber"
                    value={formData.accountNumber || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 p-2 focus:ring-2 focus:ring-[#35ff69]"
                    required
                  />
                </div>
              )}

              {/* Pay Now simulation */}
              {!formData.paymentSuccess && (
                <button
                  onClick={() => {
                    const txId = "TXN-" + Math.floor(Math.random() * 1000000);
                    setFormData({
                      ...formData,
                      paymentSuccess: true,
                      transactionId: txId,
                    });
                  }}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Pay Now
                </button>
              )}
              {formData.paymentSuccess && (
                <div className="mt-4 rounded-xl border border-green-400 bg-green-100 p-4">
                  <p className="text-green-700 font-semibold">
                    Payment Successful.
                  </p>
                  <p className="text-gray-700">
                    Transaction ID: <strong>{formData.transactionId}</strong>
                  </p>
                </div>
              )}

              {/* Final Submit */}
              <div className="flex justify-between mt-6">
                <button onClick={prevStep} className="rounded-xl bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600">Back</button>
                <button
                  onClick={async () => {
                    try {
                      const token = localStorage.getItem("jwt");
                      if (!token) {
                        alert("No token found. Please log in again.");
                        return;
                      }
                      // eslint-disable-next-line no-unused-vars
                      const { documentsPdf, docNRC, docBirthCert, docPhoto, ...applicationData } = formData;
                      const res = await fetch("http://localhost/mrJonas/backend/public/index.php/application?action=submit", {
                        method: "POST",
                        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                        body: JSON.stringify(applicationData),
                      });
                      const appData = await res.json();
                      if (appData.error) {
                        alert("Error: " + appData.error);
                        return;
                      }
                      const applicationId = appData.application_id;
                      const passportNumber = appData.passport_number;
                      const transactionId = appData.transaction_id;

                      // 2. Upload combined PDF document
                      const uploadFile = async (file) => {
                        const fd = new FormData();
                        fd.append("application_id", applicationId);
                        fd.append("file", file);

                        const uploadRes = await fetch(
                          "http://localhost/mrJonas/backend/public/index.php/application?action=upload",
                          {
                            method: "POST",
                            headers: { Authorization: `Bearer ${token}` },
                            body: fd,
                          }
                        );
                        return await uploadRes.json();
                      };

                      if (documentsPdf) {
                        const result = await uploadFile(documentsPdf);
                        if (result.error) alert("Document upload failed: " + result.error);
                      }

                      // 3. Final confirmation
                      alert(
                        `Application submitted successfully!\nPassport Number: ${passportNumber}\nTransaction ID: ${transactionId}`
                      );

                      // ✅ Redirect back to dashboard
                      setView("menu");
                      setStep(1);
                    } catch (err) {
                      alert("Submission failed: " + err.message);
                    }
                  }}
                  className="rounded-xl bg-[#00731D] px-6 py-2 text-white transition hover:bg-[#169a3b] disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!formData.paymentSuccess}
                >
                  Submit Application
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ApplicantDashboard;







