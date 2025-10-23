import pg from 'pg'

export async function dbQuery(queryString) {
  const db = new pg.Pool({
    connectionString: process.env.NEXT_POSTGRES,
  });

  return db.query(queryString)
}
