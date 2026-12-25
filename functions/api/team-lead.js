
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

    if (!env.TEAM_LEAD_API_KEY) {
      throw new Error("Dashboard API key is not configured.");
    }

    const response = await fetch(env.GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "getDashboardData",
        apiKey: env.TEAM_LEAD_API_KEY
      })
    });

    const result = await response.json();

    if (result.success !== true) {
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
