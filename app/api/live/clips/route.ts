import { NextRequest, NextResponse } from "next/server";
import { members } from "../../../data/members";

type TwitchUser = {
  id: string;
  login: string;
  display_name: string;
};

type TwitchClip = {
  id: string;
  title: string;
  url: string;
  embed_url: string;
  thumbnail_url: string;
  view_count: number;
  created_at: string;
  broadcaster_name: string;
  creator_name: string;
};

type ClipWithChannel = TwitchClip & {
  broadcaster_login: string;
};

async function getAccessToken() {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Twitch API -tunnukset puuttuvat.");
  }

  const response = await fetch(
    "https://id.twitch.tv/oauth2/token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "client_credentials",
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Twitch-tokenin hakeminen epäonnistui.");
  }

  const data = await response.json();

  return data.access_token as string;
}

export async function GET(request: NextRequest) {
  try {
    const clientId = process.env.TWITCH_CLIENT_ID;

    if (!clientId) {
      throw new Error("TWITCH_CLIENT_ID puuttuu.");
    }

    const newsMode =
      request.nextUrl.searchParams.get("mode") === "news";
      const profileMode =
  request.nextUrl.searchParams.get("mode") === "profile";

const profileUsername =
  request.nextUrl.searchParams.get("user")?.trim().toLowerCase();

const latestMode = !newsMode && !profileMode;

    const channels = [
      ...new Set(
        members
          .map((member) => member.twitch?.trim().toLowerCase())
          .filter(Boolean)
      ),
    ];

    if (newsMode && !channels.includes("koposquadtv")) {
      channels.push("koposquadtv");
    }
if (profileMode) {
  if (!profileUsername || !channels.includes(profileUsername)) {
    return NextResponse.json({ data: [] });
  }

  channels.splice(0, channels.length, profileUsername);
}
    if (channels.length === 0) {
      return NextResponse.json({ data: [] });
    }

    const token = await getAccessToken();

    const headers = {
      "Client-ID": clientId,
      Authorization: `Bearer ${token}`,
    };

    const users: TwitchUser[] = [];

    for (let i = 0; i < channels.length; i += 100) {
      const usersQuery = channels
        .slice(i, i + 100)
        .map((channel) => `login=${encodeURIComponent(channel)}`)
        .join("&");

      const usersResponse = await fetch(
        `https://api.twitch.tv/helix/users?${usersQuery}`,
        {
          headers,
          cache: "no-store",
        }
      );

      if (!usersResponse.ok) {
        throw new Error("Twitch-käyttäjien hakeminen epäonnistui.");
      }

      const usersData = await usersResponse.json();

      users.push(...(usersData.data ?? []));
    }

    const now = new Date();

    const sevenDaysAgo = new Date(
      now.getTime() - 7 * 24 * 60 * 60 * 1000
    );

    const failedChannels: string[] = [];

    const results = await Promise.all(
      users.map(async (user) => {
        const userClips: ClipWithChannel[] = [];
        let cursor: string | undefined;

        do {
          const params = new URLSearchParams({
            broadcaster_id: user.id,
            first: "100",
          });

if (newsMode || latestMode) {
  params.set("started_at", sevenDaysAgo.toISOString());
  params.set("ended_at", now.toISOString());
}

          if (cursor) {
            params.set("after", cursor);
          }

          const clipsResponse = await fetch(
            `https://api.twitch.tv/helix/clips?${params.toString()}`,
            {
              headers,
              cache: "no-store",
            }
          );

          if (!clipsResponse.ok) {
            console.error(
              `Klippien hakeminen epäonnistui: ${user.login}`
            );

            failedChannels.push(user.login);
            break;
          }

          const clipsData = await clipsResponse.json();

          const clips = (clipsData.data ?? []) as TwitchClip[];

          userClips.push(
            ...clips.map((clip) => ({
              ...clip,
              broadcaster_login: user.login,
            }))
          );

cursor =
  newsMode ||
  latestMode ||
  (profileMode && userClips.length < 500)
    ? clipsData.pagination?.cursor
    : undefined;

        } while (cursor);

        return userClips;
      })
    );

    const clips = [
      ...new Map(
        results.flat().map((clip) => [clip.id, clip])
      ).values(),
    ];

if (newsMode || latestMode) {
  // Uusimmat klipit ensimmäiseksi
  clips.sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      );
    } else {
      // KLIPIT-SIVU: säilytetään nykyinen järjestys
      clips.sort((a, b) => {
        const orderA = channels.indexOf(a.broadcaster_login);
        const orderB = channels.indexOf(b.broadcaster_login);

        if (orderA !== orderB) {
          return orderA - orderB;
        }

        return (
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
        );
      });
    }

    return NextResponse.json({
      data: clips,
mode: profileMode ? "profile" : newsMode ? "news" : "latest",
      updatedAt: now.toISOString(),
      partial: failedChannels.length > 0,
      failedChannels,
    });
  } catch (error) {
    console.error("Clips API error:", error);

    return NextResponse.json(
      {
        data: [],
        error: "Twitch-klippien hakeminen epäonnistui.",
      },
      {
        status: 500,
      }
    );
  }
}