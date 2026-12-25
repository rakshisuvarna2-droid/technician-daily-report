
export async function onRequestPost(context) {
  try {
    const { request, env } = context;

    const body = await request.json();

    const username = String(body.username || "");
    const password = String(body.password || "");

    if (
      username !== env.TEAM_LEAD_USERNAME ||
      password !== env.TEAM_LEAD_PASSWORD
    ) {
      return Response.json(
        { success: false, error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const appsScriptUrl = env.GOOGLE_APPS_SCRIPT_URL;

    if (!appsScriptUrl) {
      throw new Error("Google Apps Script URL is not configured.");
    }

    const response = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "getDashboardData"
      })
    });

    const result = await response.json();

    if (!response.ok || result.success !== true) {
      throw new Error(
        result.error || "Unable to retrieve dashboard reports."
      );
    }

    return Response.json({
      success: true,
      rtReports: result.rtReports || [],
      qtReports: result.qtReports || []
    });

  } catch (error) {
    return Response.json(
      {
        success: false,
        error: error.message || "Dashboard request failed."
      },
      { status: 500 }
    );
  }
}
