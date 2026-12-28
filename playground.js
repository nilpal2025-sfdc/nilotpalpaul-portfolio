(() => {
  const tabs = [...document.querySelectorAll("[data-demo]")];
  const hcpPanel = document.getElementById("hcpDemo");
  const sitePanel = document.getElementById("siteDemo");
  const hcpResult = document.getElementById("hcpResult");
  const siteResult = document.getElementById("siteResult");
  if (!tabs.length || !hcpPanel || !sitePanel) return;

  const hcpExamples = {
    followup: {
      title: "Fictional HCP briefing",
      context: "Dr. Maya Raman is a fictional cardiologist. The example profile indicates a prior discussion about a therapy area and a follow-up request for additional clinical information.",
      newInfo: "A fictional interaction note records that the requested information was shared after the previous meeting. No new clinical preference or prescribing behaviour is inferred.",
      objective: "Confirm whether the information addressed the question, understand any remaining evidence needs and agree on an appropriate next follow-up.",
      review: "The representative should verify the source, date and accuracy of every interaction note before using it. The assistant must not infer treatment decisions or recommend clinical action."
    },
    new: {
      title: "Fictional first-meeting briefing",
      context: "Dr. Maya Raman is a fictional cardiologist with a stated interest in the selected therapy area. No real healthcare professional or medical record is represented.",
      newInfo: "The example profile contains only a specialty, an area of professional interest and a preference for concise scientific material.",
      objective: "Understand the clinician's information needs, share approved material relevant to the discussion and capture questions for an appropriate medical follow-up.",
      review: "The representative must use approved content and route medical questions through the correct medical-information process."
    },
    medical: {
      title: "Fictional medical-information follow-up",
      context: "A fictional HCP interaction contains an open question about clinical evidence. This demo does not contain actual clinical claims or product information.",
      newInfo: "The prior note indicates that the question was referred for medical review and that a response is pending.",
      objective: "Check the status of the approved response, confirm whether it has been received and record any additional question for the medical team.",
      review: "The assistant must not generate or improvise medical answers. Scientific responses require approved sources and qualified human review."
    }
  };

  const siteExamples = {
    access: [
      ["Site North", "Established referral relationships; patient-access evidence needs validation.", "Review access"],
      ["Site Central", "Broad catchment indicated in the fictional profile; feasibility assumptions need confirmation.", "Validate reach"],
      ["Site South", "Smaller stated catchment; additional referral mapping may be needed.", "Further review"]
    ],
    readiness: [
      ["Site Central", "Fictional start-up checklist appears more complete; key documents still require verification.", "Review readiness"],
      ["Site North", "Several start-up dependencies are marked as open in the example profile.", "Resolve gaps"],
      ["Site South", "The example profile shows dependencies that require owner and date confirmation.", "Further review"]
    ],
    experience: [
      ["Site North", "The fictional profile indicates experience in a comparable therapeutic area.", "Check evidence"],
      ["Site South", "Some relevant study experience is listed; recency and investigator involvement need review.", "Validate record"],
      ["Site Central", "The example profile lists broader operational experience but less directly comparable study detail.", "Further review"]
    ]
  };

  const setMode = mode => {
    tabs.forEach(tab => {
      const active = tab.dataset.demo === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    hcpPanel.hidden = mode !== "hcp";
    sitePanel.hidden = mode !== "site";
  };

  tabs.forEach(tab => tab.addEventListener("click", () => setMode(tab.dataset.demo)));

  document.getElementById("runHcpDemo")?.addEventListener("click", () => {
    const example = hcpExamples[document.getElementById("hcpFocus").value] || hcpExamples.followup;
    hcpResult.innerHTML = `
      <div class="demo-result-head"><strong>${example.title}</strong><span class="demo-result-tag">SYNTHETIC EXAMPLE</span></div>
      <div class="demo-result-block"><b>CONTEXT ASSEMBLED</b><p>${example.context}</p></div>
      <div class="demo-result-block"><b>RECENT INFORMATION</b><p>${example.newInfo}</p></div>
      <div class="demo-result-block"><b>SUGGESTED CONVERSATION OBJECTIVE</b><p>${example.objective}</p></div>
      <div class="demo-review"><span>HUMAN REVIEW</span><p>${example.review}</p></div>`;
  });

  document.getElementById("runSiteDemo")?.addEventListener("click", () => {
    const rows = siteExamples[document.getElementById("sitePriority").value] || siteExamples.access;
    siteResult.innerHTML = `
      <div class="demo-result-head"><strong>Illustrative site comparison</strong><span class="demo-result-tag">SYNTHETIC EXAMPLE</span></div>
      <div class="demo-result-block"><b>PRIORITY-BASED SIGNALS</b><p>These fictional profiles are ordered for discussion against the selected priority. This is not a validated ranking or a recommendation to select a site.</p></div>
      <div class="demo-site-table">${rows.map(row => `<div class="demo-site-row"><strong>${row[0]}</strong><span>${row[1]}</span><em>${row[2]}</em></div>`).join("")}</div>
      <div class="demo-review"><span>HUMAN REVIEW</span><p>Study teams must validate source data, feasibility, investigator capacity, patient population assumptions and local requirements before making a site decision.</p></div>`;
  });
})();
