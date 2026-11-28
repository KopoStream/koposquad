import { NextResponse } from "next/server";
import { members } from "../../data/members";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const news = [...members]
      .reverse()
      .filter(
        (member) =>
          !member.role.toLowerCase().includes("perustaja")
      )
      .map((member) => {
        const role = member.role.toLowerCase();

        let title = `${member.name} osana KOPOSQUADia`;
        let label = "Yhteisö";
        let description = `${member.name} kuuluu KOPOSQUAD-yhteisöön.`;

        if (role.includes("moderaattori")) {
          title = `${member.name} osana moderaattoritiimiä`;
          label = "Moderaattori";
          description = `${member.name} toimii KOPOSQUADin moderaattorina ja on mukana ylläpitämässä yhteisön toimintaa.`;
        } else if (role.includes("striimaaja")) {
          title = `${member.name} osana striimaajatiimiä`;
          label = "Striimaaja";
          description = `${member.name} on mukana KOPOSQUADin striimaajatiimissä. Tutustu hänen sisältöönsä ja lähetyksiinsä.`;
        } else if (role.includes("sisällöntuottaja")) {
          title = `${member.name} osana sisällöntuottajatiimiä`;
          label = "Sisällöntuottaja";
          description = `${member.name} toimii KOPOSQUADin sisällöntuottajana.`;
        }

        return {
          id: `member-${member.twitch || member.name}`,
          category: "Yhteisö",
          label,
          title,
          description,
          image: member.image || "/images/ks-logo.png.png",
          href: member.twitch
            ? `/member/${encodeURIComponent(member.twitch)}`
            : "/#tiimi",
          button: "Tutustu jäseneen",
          portrait: true,
        };
      });

    return NextResponse.json(
      {
        success: true,
        updatedAt: new Date().toISOString(),
        data: news,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("KOPOSQUAD NEWS API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        data: [],
        error: "Uutisten hakeminen epäonnistui.",
      },
      { status: 500 }
    );
  }
}