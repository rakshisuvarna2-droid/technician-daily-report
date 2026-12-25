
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
      error: "Invalid request."
    }, 400);
  }

  if (!data || !["QT", "RT"].includes(data.role)) {
    return json({
      success: false,
      error: "Invalid report type."
    }, 400);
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
        error: result.error || "Google Sheets did not confirm the submission.",
        stage: result.stage || "Not provided by Google",
        httpStatus: response.status
      }, 502);
    }

    return json({
      success: true,
      message: "Report saved successfully."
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
