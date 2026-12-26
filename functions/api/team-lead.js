
export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();

    const username = String(body.username || "");
    const password = String(body.password || "");

    if (
      !username ||
      !password ||
      username !== env.TEAM_LEAD_USERNAME ||
      password !== env.TEAM_LEAD_PASSWORD
    ) {
      return json({
        success: false,
        error: "Invalid username or password."
      }, 401);
    }

    if (!env.GOOGLE_APPS_SCRIPT_URL || !env.TEAM_LEAD_API_KEY) {
      return json({
        success: false,
        error: "Team Lead backend is not configured."
      }, 500);
    }

    const action = body.action || "getDashboardData";

    const allowedActions = [
      "getDashboardData",
      "updateReport",
      "deleteReport"
    ];

    if (!allowedActions.includes(action)) {
      return json({
        success: false,
        error: "Invalid dashboard action."
      }, 400);
    }

    const payload = {
      action,
      apiKey: env.TEAM_LEAD_API_KEY
    };

    if (action === "updateReport" || action === "deleteReport") {
      payload.reportId = body.reportId;
      payload.role = body.role;
      payload.actor = username;

      if (action === "updateReport") {
        payload.updates = body.updates || {};
      }
    }

    const response = await fetch(env.GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      redirect: "follow"
    });

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      return json({
        success: false,
        error: "Google Apps Script returned an unexpected response.",
        details: responseText.substring(0, 500)
      }, 502);
    }

    if (!response.ok || result.success !== true) {
      return json({
        success: false,
        error: result.error || "Dashboard request failed."
      }, 502);
    }

    if (action === "getDashboardData") {
      return json({
        success: true,
        rtReports: result.rtReports || [],
        qtReports: result.qtReports || [],
        generatedAt: result.generatedAt || null
      });
    }

    return json({
      success: true,
      message: result.message || "Operation completed successfully."
    });

  } catch (error) {
    return json({
      success: false,
      error: error.message || "Dashboard request failed."
    }, 500);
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
