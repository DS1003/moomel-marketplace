import dotenv from 'dotenv';
import path from 'path';

dotenv.config();
console.log('1. DATABASE_URL present:', !!process.env.DATABASE_URL);

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
console.log('2. DATABASE_URL present:', !!process.env.DATABASE_URL);

console.log('CWD:', process.cwd());
console.log('Project Root (estimated):', __dirname);
