import { NextRequest, NextResponse } from "next/server";
import { members } from "../../../data/members";

export async function GET(request: NextRequest) {
  try {
    const username = request.nextUrl.searchParams
      .get("user")
      ?.trim()
      .toLowerCase();

    const allowed = members.some(
      (member) => member.twitch?.trim().toLowerCase() === username
    );

    if (!username || !allowed) {
      return NextResponse.json({ data: [] });
    }

    const clientId = process.env.TWITCH_CLIENT_ID;
    const clientSecret = process.env.TWITCH_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      throw new Error("Twitch API -tunnukset puuttuvat.");
    }

    const tokenResponse = await fetch(
      "https://id.twitch.tv/oauth2/token",
      {
        method: "POST",
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: "client_credentials",
        }),
        cache: "no-store",
      }
    );

    if (!tokenResponse.ok) {
      throw new Error("Tokenin hakeminen epäonnistui.");
    }

    const tokenData = await tokenResponse.json();

    const headers = {
      "Client-ID": clientId,
      Authorization: `Bearer ${tokenData.access_token}`,
    };

    const userResponse = await fetch(
      `https://api.twitch.tv/helix/users?login=${encodeURIComponent(username)}`,
      {
        headers,
        cache: "no-store",
      }
    );

    if (!userResponse.ok) {
      throw new Error("Käyttäjän hakeminen epäonnistui.");
    }

    const userData = await userResponse.json();
    const user = userData.data?.[0];

    if (!user) {
      return NextResponse.json({ data: [] });
    }

    const videoResponse = await fetch(
      `https://api.twitch.tv/helix/videos?user_id=${user.id}&type=archive&first=5&sort=time`,
      {
        headers,
        cache: "no-store",
      }
    );

    if (!videoResponse.ok) {
      throw new Error("Lähetysten hakeminen epäonnistui.");
    }

    const videoData = await videoResponse.json();

    return NextResponse.json({
      username,
      data: videoData.data ?? [],
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Activity API error:", error);

    return NextResponse.json(
      {
        data: [],
        error: "Toiminnan hakeminen epäonnistui.",
      },
      { status: 500 }
    );
  }
}