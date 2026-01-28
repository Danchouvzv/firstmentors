# 🚀 Supabase Integration Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Database Schema Setup
Copy the entire SQL from `DATABASE_SCHEMA.sql` and run it in your Supabase SQL Editor:
1. Go to your Supabase project dashboard
2. Click "SQL Editor" on the left sidebar
3. Click "New Query"
4. Paste the entire contents of `DATABASE_SCHEMA.sql`
5. Click "Run"

### 3. Environment Variables
Your `.env.local` is already configured with:
```env
VITE_SUPABASE_URL=https://facxuydtnewxeiuwnlgt.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc... (your anonymous key)
VITE_DISABLE_SUPABASE=false
```

### 4. Start Development
```bash
npm run dev
```

## File Structure

```
src/
├── supabase.ts                    # Supabase client initialization
├── supabaseTypes.ts               # Generated TypeScript types
├── services/
│   ├── authService.ts            # Authentication & profile management
│   ├── databaseService.ts         # Database CRUD operations
│   └── hooks.ts                  # Custom React hooks for data fetching
└── App.tsx                        # Main component (now with Supabase support)
```

## Key Features Implemented

### ✅ Authentication
- Sign up with email/password
- Sign in with email/password
- OAuth support (Google, GitHub, Discord)
- Session management
- Profile management

### ✅ Data Management
- Courses and lessons tracking
- Resources management
- User progress tracking
- Mentor stats and badges
- Support tickets system
- Activity logging

### ✅ Security
- Row Level Security (RLS) policies
- Role-based access control (Mentor/Admin)
- Email protection (public_profiles view)
- Secure file storage with path restrictions

## Usage Examples

### Using Auth Service
```typescript
import { authService } from './services/authService';

// Sign up
await authService.signUp(email, password);

// Sign in
await authService.signIn(email, password);

// Get current user profile
const profile = await authService.getProfile(userId);

// Update profile
await authService.updateProfile(userId, {
  name: 'New Name',
  bio: 'Updated bio'
});
```

### Using Database Service
```typescript
import { databaseService } from './services/databaseService';

// Get all courses
const courses = await databaseService.getCourses();

// Update course progress
await databaseService.updateCourseProgress(profileId, courseId, 50);

// Get resources by category
const resources = await databaseService.getResourcesByCategory('Code');

// Log activity
await databaseService.logActivity(
  profileId,
  'lesson_completed',
  lessonId,
  { timeSpent: 15 }
);
```

### Using Custom Hooks
```typescript
import { useCourses, useLessons, useResources } from './services/hooks';

function MyComponent() {
  const { courses, isLoading, error } = useCourses();
  const { lessons } = useLessons(courseId);
  const { resources } = useResources();

  if (isLoading) return <Loader />;
  if (error) return <Error message={error} />;
  
  return <div>{courses.length} courses available</div>;
}
```

## Troubleshooting

### Supabase Not Initializing
- Check `.env.local` has correct URL and keys
- Verify `VITE_DISABLE_SUPABASE=false`
- Check browser console for errors
- Demo mode banner will show if disabled

### Authentication Errors
- Ensure user is signed up before signing in
- Check RLS policies in Supabase dashboard
- Verify user role in profiles table

### Database Queries Failing
- Ensure you're authenticated (queries need user context)
- Check RLS policies allow the operation
- Verify table has is_active = true

### Performance Issues
- Monitor database query counts in Supabase dashboard
- Use pagination for large data sets
- Implement caching for frequently accessed data

## Next Steps

1. **Test Authentication Flow**
   - [ ] Sign up new user
   - [ ] Verify profile created in Supabase
   - [ ] Sign in with credentials
   - [ ] Check dashboard loads

2. **Integrate Data Fetching**
   - [ ] Update Courses.tsx to use databaseService
   - [ ] Update Resources.tsx to use databaseService
   - [ ] Add loading states to components
   - [ ] Add error handling

3. **Track User Progress**
   - [ ] Hook lesson completion to updateLessonProgress()
   - [ ] Hook course completion to updateCourseProgress()
   - [ ] Display progress in UI

4. **Implement Support Tickets**
   - [ ] Wire Support.tsx to create tickets
   - [ ] Show ticket history in support page
   - [ ] Add ticket responses

5. **Deploy to Production**
   - [ ] Run test suite
   - [ ] Test all auth flows
   - [ ] Verify RLS policies work
   - [ ] Monitor performance

## Documentation

- [Supabase Integration Report](./SUPABASE_INTEGRATION.md) - Detailed analysis and issues
- [Database Schema](./DATABASE_SCHEMA.sql) - Full SQL schema
- [Supabase Docs](https://supabase.com/docs) - Official documentation

## Support

For issues or questions:
1. Check the [Supabase Integration Report](./SUPABASE_INTEGRATION.md)
2. Review [Database Schema](./DATABASE_SCHEMA.sql)
3. Check browser console for error messages
4. Enable demo mode if needed: `VITE_DISABLE_SUPABASE=true`

## Security Notes

⚠️ **Never commit real credentials to git!**

The current `.env.local` contains:
- ✅ Public (safe to share): VITE_SUPABASE_URL
- ⚠️ Sensitive (token, safe in frontend): VITE_SUPABASE_ANON_KEY
- Firebase keys in firebase.ts should be moved to .env.local

For production:
1. Use environment-specific .env files
2. Never commit .env.local
3. Add .env.local to .gitignore
4. Use Supabase project-specific credentials
5. Enable email verification
6. Enable password reset flow
7. Configure CORS for production domain
