import { NextRequest } from "next/server";
import { endAuth } from "../../auth";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export function POST(req:NextRequest){ return endAuth(req); }
