// Previous NeoDove endpoint removed
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ status: "disabled" }, { status: 404 });
}
