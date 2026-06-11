import { promises as fs } from "fs";
import path from "path";
import type { NextRequest } from "next/server";

const leadsFile = path.join(process.cwd(), "data", "leads.json");

export async function GET(request: NextRequest) {
  try {
    const data = await fs.readFile(leadsFile, "utf-8");
    const leads = JSON.parse(data);
    return new Response(JSON.stringify(leads), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    // If file missing, return empty array
    return new Response(JSON.stringify([]), { status: 200, headers: { "Content-Type": "application/json" } });
  }
}

export async function POST(request: NextRequest) {
  try {
    const newLead = await request.json();
    const now = new Date().toISOString();
    const leadWithTimestamp = { ...newLead, createdAt: now };
    let leads: any[] = [];
    try {
      const data = await fs.readFile(leadsFile, "utf-8");
      leads = JSON.parse(data);
    } catch (_) {
      // file may not exist yet
    }
    leads.push(leadWithTimestamp);
    await fs.writeFile(leadsFile, JSON.stringify(leads, null, 2), "utf-8");
    return new Response(JSON.stringify(leadWithTimestamp), { status: 201, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to save lead" }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
}
