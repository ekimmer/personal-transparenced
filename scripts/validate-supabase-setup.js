/**
 * Supabase Setup Validation Script
 * Run with: node scripts/validate-supabase-setup.js
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: resolve(__dirname, '../.env') });

const REQUIRED_TABLES = [
  'profiles',
  'user_preferences',
  'resources',
  'contracts',
  'students',
  'tutors',
  'jobs',
  'sessions',
  'messages',
  'notes',
  'audit_logs'
];

async function validateSetup() {
  console.log('🔍 Validating Supabase Setup...\n');

  // Check environment variables
  console.log('1️⃣  Checking Environment Variables...');
  const supabaseUrl = process.env.VITE_PROD_SUPABASE_URL;
  const supabaseKey = process.env.VITE_PROD_SUPABASE_ANON_KEY;

  if (!supabaseUrl) {
    console.error('❌ VITE_PROD_SUPABASE_URL is missing in .env file');
    process.exit(1);
  }
  if (!supabaseKey) {
    console.error('❌ VITE_PROD_SUPABASE_ANON_KEY is missing in .env file');
    process.exit(1);
  }
  console.log('✅ Environment variables found\n');

  // Create Supabase client
  console.log('2️⃣  Testing Supabase Connection...');
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    const { data, error } = await supabase.auth.getSession();
    if (error && error.message !== 'Auth session missing!') {
      throw error;
    }
    console.log('✅ Successfully connected to Supabase\n');
  } catch (error) {
    console.error('❌ Failed to connect to Supabase:', error.message);
    process.exit(1);
  }

  // Check tables
  console.log('3️⃣  Checking Database Tables...');
  let allTablesExist = true;

  for (const table of REQUIRED_TABLES) {
    try {
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .limit(1);
      
      if (error) {
        console.error(`❌ Table '${table}' error:`, error.message);
        allTablesExist = false;
      } else {
        console.log(`✅ Table '${table}' exists`);
      }
    } catch (error) {
      console.error(`❌ Table '${table}' check failed:`, error.message);
      allTablesExist = false;
    }
  }

  console.log('\n');

  if (!allTablesExist) {
    console.log('⚠️  Some tables are missing. Please run the schema from src/database/schema.sql');
    console.log('   Go to Supabase Dashboard → SQL Editor → Run the schema\n');
  }

  // Test profile query (common operation)
  console.log('4️⃣  Testing Common Operations...');
  try {
    const { data: profiles, error } = await supabase
      .from('profiles')
      .select('id, email, role')
      .limit(5);
    
    if (error) {
      console.error('❌ Failed to query profiles:', error.message);
    } else {
      console.log(`✅ Successfully queried profiles table (${profiles.length} rows)`);
    }
  } catch (error) {
    console.error('❌ Profile query failed:', error.message);
  }

  console.log('\n');

  // Summary
  if (allTablesExist) {
    console.log('🎉 Supabase setup is complete and working!');
    console.log('   You can now start developing with full database access.\n');
  } else {
    console.log('⚠️  Setup incomplete. Please apply the database schema.');
    console.log('   See SUPABASE_SETUP.md for instructions.\n');
  }
}

validateSetup().catch(console.error);

