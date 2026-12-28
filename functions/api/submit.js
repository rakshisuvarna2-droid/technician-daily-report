
export async function onRequestPost({ request, env }) {
  const endpoint = env.GOOGLE_APPS_SCRIPT_URL;

  if (!endpoint) {
    return json({
      success: false,
      error: "Server is not configured."
    }, 500);
  }

  let data;

  try {
    data = await request.json();
  } catch {
    return json({
      success: false,
      error: "Invalid request JSON."
    }, 400);
  }

  if (!data || !["QT", "RT"].includes(data.role)) {
    return json({
      success: false,
      error: "Invalid report type."
    }, 400);
  }

  // Check RT repair fields before forwarding.
  if (data.role === "RT") {
    const requiredFields = [
      "repairTotalAttempted",
      "repaired",
      "repairPending",
      "repairNote"
    ];

    const missingFields = requiredFields.filter(
      field => data[field] === undefined || data[field] === null
    );

    if (missingFields.length > 0) {
      return json({
        success: false,
        error: "RT repair fields are missing from the submitted data.",
        missingFields,
        receivedRepairData: {
          repairTotalAttempted: data.repairTotalAttempted,
          repaired: data.repaired,
          repairPending: data.repairPending,
          repairNote: data.repairNote
        }
      }, 400);
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data),
      redirect: "follow"
    });

    const text = await response.text();

    let result;

    try {
      result = JSON.parse(text);
    } catch {
      return json({
        success: false,
        error: "Google returned an unexpected response.",
        details: text.substring(0, 1000),
        httpStatus: response.status
      }, 502);
    }

    if (!response.ok || result.success !== true) {
      return json({
        success: false,
        error:
          (result.error || "Google Sheets did not confirm the submission.") +
          " | Stage: " + (result.stage || "Not provided"),
        httpStatus: response.status,
        googleResponse: result
      }, 502);
    }

    return json({
      success: true,
      message: "Report saved successfully.",
      receivedRepairData: data.role === "RT" ? {
        repairTotalAttempted: data.repairTotalAttempted,
        repaired: data.repaired,
        repairPending: data.repairPending,
        repairNote: data.repairNote
      } : undefined
    });

  } catch (err) {
    return json({
      success: false,
      error: "Could not connect to Google Apps Script.",
      details: err.message
    }, 502);
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
}
