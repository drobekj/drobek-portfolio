import { NextRequest } from "next/server";
import { finishAuth } from "../../auth";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export function GET(req:NextRequest){ return finishAuth(req); }
