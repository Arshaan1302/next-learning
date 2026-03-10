export async function GET(req: Request) {

 const { searchParams } = new URL(req.url)

 const id = searchParams.get("id")
 const rid = searchParams.get("rid")

 return (
     Response.json({id,rid})   
)
    

}