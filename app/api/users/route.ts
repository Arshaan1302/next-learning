import { getConnection } from "../../lib/db"

export async function GET(req: Request) {

  const { searchParams } = new URL(req.url);
  const name = searchParams.get("user_name");

  console.log(name);

  const pool = await getConnection();

  const result = await pool
    .request()
    .input("name", name)
    .query("SELECT * FROM ms_users WHERE user_name = @name");

  return Response.json(result.recordset);
}