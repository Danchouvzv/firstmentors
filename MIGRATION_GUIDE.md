# 🔄 Migration Guide: Firebase → Supabase

## Overview
This guide helps you migrate user data from Firebase to Supabase while maintaining both systems in parallel during the transition period.

## Phase 1: Preparation

### 1. Backup Firebase Data
```bash
# Export users collection from Firebase Console
# Firebase Console → Firestore Database → Menu → Export Collections
# This creates a file like: users_export.json
```

### 2. Verify Supabase Schema
- [ ] Run DATABASE_SCHEMA.sql in Supabase
- [ ] Verify all tables created
- [ ] Check RLS policies enabled
- [ ] Test auth setup

### 3. Test Supabase Locally
```bash
# Start dev server
npm run dev

# Try signing up → should create profile in Supabase
# Check Supabase dashboard for new profile
```

## Phase 2: Dual-Write Mode (Safety)

This keeps both Firebase and Supabase in sync during testing.

### 1. Modify Database Service
In `services/databaseService.ts`, wrap each operation:

```typescript
export const databaseService = {
  async getCourses() {
    const supabase = useSupabase();
    if (!supabase) {
      // Fallback to Firebase
      return getCoursesFirebase();
    }
    
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_active', true);
    
    if (error) {
      console.warn('Supabase error, falling back to Firebase', error);
      return getCoursesFirebase();
    }
    
    return data || [];
  }
};
```

### 2. Modify Auth Service
Similar dual-write approach:

```typescript
export const authService = {
  async createProfile(userId: string, profile: any) {
    const supabase = useSupabase();
    
    try {
      if (supabase) {
        // Write to Supabase
        const result = await supabase
          .from('profiles')
          .insert({ id: userId, ...profile })
          .select()
          .single();
        
        // Also write to Firebase for backup
        await writeProfileFirebase(userId, profile);
        
        return result.data;
      }
    } catch (error) {
      console.error('Supabase write failed', error);
      // Fall back to Firebase only
      return await writeProfileFirebase(userId, profile);
    }
  }
};
```

## Phase 3: Data Migration

### 1. Export Firebase Data Script
Create `scripts/exportFirebase.js`:

```javascript
// Run this in Firebase Console's terminal
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();

(async () => {
  const users = await db.collection('users').get();
  const data = [];
  
  users.forEach(doc => {
    data.push({
      id: doc.id,
      ...doc.data()
    });
  });
  
  console.log(JSON.stringify(data, null, 2));
  // Save to users_data.json
})();
```

### 2. Transform Firebase Data
Create `scripts/transformData.js`:

```javascript
const fs = require('fs');

// Map Firebase fields to Supabase fields
const transform = (firebaseData) => {
  return {
    id: firebaseData.id || firebaseData.uid,
    name: firebaseData.name || 'Operative',
    email: firebaseData.email,
    role: firebaseData.role || 'Mentor',
    team_number: firebaseData.teamNumber,
    school: firebaseData.school,
    region: firebaseData.region,
    bio: firebaseData.bio || '',
    avatar_url: firebaseData.avatar_url,
    created_at: firebaseData.joinedDate ? new Date(firebaseData.joinedDate).toISOString() : new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
};

const data = JSON.parse(fs.readFileSync('users_data.json', 'utf-8'));
const transformed = data.map(transform);

fs.writeFileSync('users_transformed.json', JSON.stringify(transformed, null, 2));
console.log('✅ Transformed', transformed.length, 'users');
```

### 3. Import to Supabase
Create `scripts/importSupabase.js`:

```javascript
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // Use service role for admin operations
);

(async () => {
  const data = JSON.parse(fs.readFileSync('users_transformed.json', 'utf-8'));
  
  for (const user of data) {
    try {
      const { data: result, error } = await supabase
        .from('profiles')
        .upsert(user);
      
      if (error) {
        console.error(`Failed to import ${user.id}:`, error);
      } else {
        console.log(`✅ Imported ${user.id}`);
      }
    } catch (err) {
      console.error(`Error importing ${user.id}:`, err);
    }
  }
})();
```

### 4. Migrate Mentor Stats

Create similar scripts for:
- `mentor_stats`
- `mentor_badges`
- `user_course_progress`
- `user_lesson_progress`
- `tickets`

## Phase 4: Testing & Validation

### 1. Validate Data Integrity
```typescript
// Create test: /tests/migration.test.ts
async function validateMigration() {
  const firebaseCount = await getFirebaseUserCount();
  const supabaseCount = await getSupabaseUserCount();
  
  console.assert(
    firebaseCount === supabaseCount,
    `Count mismatch: Firebase=${firebaseCount}, Supabase=${supabaseCount}`
  );
  
  // Spot check random records
  const sampleIds = ['user1', 'user2', 'user3'];
  for (const id of sampleIds) {
    const fbData = await getFirebaseUser(id);
    const sbData = await getSupabaseUser(id);
    
    console.assert(
      fbData.name === sbData.name,
      `Data mismatch for ${id}`
    );
  }
}
```

### 2. Test Authentication
- [ ] Existing users can sign in with Supabase
- [ ] Password reset works
- [ ] OAuth flows work
- [ ] Session persists on refresh

### 3. Test Data Access
- [ ] Users can see their profile
- [ ] Courses load correctly
- [ ] Progress updates work
- [ ] Tickets system works

## Phase 5: Cutover

### 1. Read-Only Mode
Set Firebase to read-only temporarily:

```typescript
// In App.tsx
const isReadOnly = true; // During migration

// Prevent writes to Firebase
async function writeToFirebase() {
  if (isReadOnly) {
    console.log('Firebase is in read-only mode during migration');
    return;
  }
  // ... existing code
}
```

### 2. Monitor System
- [ ] Watch error logs
- [ ] Check database performance
- [ ] Verify all features work
- [ ] Monitor user feedback

### 3. Enable Supabase Only
Once confident, remove Firebase:

```typescript
// In App.tsx
if (!isSupabaseInitialized) {
  throw new Error('Supabase is required. Please configure environment variables.');
}

// Remove Firebase fallback code
```

### 4. Update Environment
```env
# Final state
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_DISABLE_SUPABASE=false

# Remove Firebase config or keep as backup for emergency
```

## Phase 6: Cleanup

### 1. Remove Firebase Code (if desired)
- [ ] Delete `firebase.ts`
- [ ] Remove `firebase` from package.json
- [ ] Update imports in App.tsx

### 2. Remove Firebase Data
```sql
-- In Supabase (after cutover is stable)
-- Delete temporary migration tables/logs if any
```

### 3. Delete Firebase Project
- [ ] Download any audit logs
- [ ] Export any remaining data
- [ ] Delete Firebase project from console

## Rollback Plan

If issues arise during migration:

### Immediate (Within hours)
1. Set Supabase back to read-only
2. Enable Firebase fallback
3. Revert environment variables
4. Notify users of temporary degraded service

### Recovery
```typescript
// In services/databaseService.ts
const useSupabase = false; // Force fallback to Firebase

// All queries will route to Firebase
// Supabase remains as sync point only
```

## Monitoring Checklist

During and after migration:

- [ ] Error rate stable
- [ ] Query performance acceptable
- [ ] Auth success rate >99%
- [ ] Zero data loss incidents
- [ ] User complaints: 0
- [ ] Database size within limits
- [ ] Backup successful

## Troubleshooting

### Users Can't Sign In
```typescript
// Check RLS policies in Supabase
// Check profiles table has user record
// Verify auth.users table created user
```

### Data Missing After Migration
```sql
-- Check if data was imported
SELECT COUNT(*) FROM profiles;
SELECT * FROM profiles LIMIT 1;

-- Check for errors in migration logs
SELECT * FROM pg_stat_activity WHERE query LIKE '%insert%';
```

### Performance Degradation
```sql
-- Check query performance
EXPLAIN ANALYZE SELECT * FROM courses WHERE is_active = true;

-- Check for missing indexes
SELECT * FROM pg_stat_user_indexes;
```

## Timeline Estimate

- **Preparation**: 1-2 days
- **Dual-write setup**: 1-2 days
- **Data export/transform**: 1 day
- **Import & validation**: 1 day
- **Testing**: 2-3 days
- **Cutover**: 1 day
- **Monitoring**: 1 week (after cutover)

**Total**: 1-2 weeks for safe migration

## Questions?

Refer to:
1. [Supabase Integration Report](./SUPABASE_INTEGRATION.md)
2. [Setup Guide](./SETUP_GUIDE.md)
3. [Supabase Documentation](https://supabase.com/docs)
