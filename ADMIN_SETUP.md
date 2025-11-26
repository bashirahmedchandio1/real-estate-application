# Wonre Admin Dashboard Setup

## Quick Start

### 1. Install Missing Dependency

```bash
npm install jose
```

### 2. Add Environment Variable

Add to your `.env.local`:

```env
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

Generate a secure secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Start Development Server

```bash
npm run dev
```

### 4. Access Admin Dashboard

Navigate to: `http://localhost:3000/admin/login`

**Login Credentials:**

- Email: `admin@wonre.com`
- Password: `Wonre2025@admin`

## Admin Routes

- `/admin/login` - Admin login page
- `/admin/dashboard` - Dashboard overview with stats
- `/admin/dashboard/properties` - Manage all properties
- `/admin/dashboard/properties/new` - Add new property
- `/admin/dashboard/properties/[id]/edit` - Edit property
- `/admin/dashboard/featured` - Manage featured properties (drag-to-reorder)

## Features

✅ Secure JWT authentication with HTTP-only cookies
✅ Full CRUD operations for properties
✅ Luxury dark theme with gold accents
✅ Comprehensive property form (images, amenities, agent info, SEO)
✅ Featured properties manager with drag-to-reorder
✅ Real-time sync with cache revalidation
✅ Responsive design
✅ Protected routes and API endpoints

## Database Migration

Since the Property model was updated, you need to either:

**Option A:** Start fresh (recommended for development)

- Create new properties through the admin dashboard

**Option B:** Migrate existing data

- Add default values for new fields (slug, currency, featured, etc.)
- Rename `features` field to `amenities`

## API Endpoints

### Public

- `GET /api/properties` - List properties (with filters, search, pagination)
- `GET /api/properties/featured` - Get featured properties
- `GET /api/properties/[id]` - Get single property

### Admin Only (Protected)

- `POST /api/properties` - Create property
- `PUT /api/properties/[id]` - Update property
- `DELETE /api/properties/[id]` - Delete property
- `PATCH /api/properties/reorder-featured` - Reorder featured

### Authentication

- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout

## Troubleshooting

**PowerShell Execution Policy Error:**
If you get an error running npm commands, run PowerShell as Administrator and execute:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**MongoDB Connection:**
Ensure your `MONGODB_URI` is correctly set in `.env.local`

**JWT Secret:**
Make sure `JWT_SECRET` is set in `.env.local` (minimum 32 characters)

For detailed documentation, see the walkthrough artifact.
