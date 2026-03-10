import sql from "mssql"

const config = {
 user: "sa2",
 password: "hello",
 server: "172.16.0.73",
 database: "Arshaan",
 options: {
   encrypt: false,
   trustServerCertificate: true
 }
}

export async function getConnection() {

 return await sql.connect(config)

}