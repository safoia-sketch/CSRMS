import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'CSRMS2',
    password: '7744',
    port: 5432
});

export default pool;