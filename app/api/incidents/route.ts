import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const incidents = await db.query(`
      SELECT i.*, r.name as ritual_name, r.color as ritual_color
      FROM incidents i
      LEFT JOIN rituals r ON i.ritual_id = r.id
      ORDER BY i.created_at DESC
    `)

    return NextResponse.json(incidents.rows)
  } catch (error) {
    console.error("Error fetching incidents:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, location, ritual_id, media_urls } = body

    const result = await db.query(
      `
      INSERT INTO incidents (title, description, location, ritual_id, media_urls, created_by)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `,
      [title, description, location, ritual_id, media_urls, session.user.id],
    )

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("Error creating incident:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
