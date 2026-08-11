# YOOM - Video Conferencing Application

A feature-rich video conferencing application built with Next.js, Stream Video SDK, and Clerk authentication. YOOM provides a seamless experience for hosting and joining video meetings with advanced features like screen sharing, recording, and real-time chat.

---

## 📑 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
  - [Frontend](#frontend)
  - [Backend & Services](#backend--services)
  - [Development Tools](#development-tools)
- [Deployment](#deployment)
  - [Live Application](#live-application)
- [Test and Admin Users Credentials](#test-and-admin-users-credentials)
  - [Regular User Credentials](#regular-user-credentials)
  - [Admin User Credentials](#admin-user-credentials)
  - [How to Set Up Admin Users in Clerk](#how-to-set-up-admin-users-in-clerk)
- [How to Use App for Regular User](#how-to-use-app-for-regular-user)
  - [Getting Started](#getting-started)
  - [Joining a Meeting](#joining-a-meeting)
  - [Managing Your Meetings](#managing-your-meetings)
- [How to Use App for Admin User](#how-to-use-app-for-admin-user)
  - [Admin Dashboard Access](#admin-dashboard-access)
  - [Managing Recordings](#managing-recordings)
  - [User Management](#user-management)
- [Installation](#installation)
  - [Prerequisites](#prerequisites)
  - [Setup Steps](#setup-steps)
- [Environment Variables](#environment-variables)
  - [Required Variables](#required-variables)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [API Routes](#api-routes)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

✅ **User Authentication** - Secure sign-in/sign-up with Clerk (Email/Password, OAuth providers: Google, GitHub, Apple)

✅ **Create Instant Meetings** - Start a video meeting instantly with a unique meeting ID

✅ **Schedule Meetings** - Schedule meetings for future dates and times with date-picker integration

✅ **Personal Room** - Each user gets a dedicated personal meeting room with a permanent link

✅ **Join Meetings** - Join meetings using meeting ID or direct link

✅ **Video & Audio Controls** - Toggle camera, microphone, and speaker settings during calls

✅ **Screen Sharing** - Share your screen with other participants in real-time

✅ **Meeting Recordings** - Record meetings and access them later from the recordings page

✅ **Recording Management** - View, download, and delete recordings stored on Stream Cloud

✅ **Live Chat** - Real-time text chat during video calls

✅ **Participant Management** - View all participants, pin speakers, and manage permissions

✅ **Grid & Speaker View** - Switch between grid layout and speaker-focused layout

✅ **Responsive Design** - Fully responsive UI that works on desktop, tablet, and mobile devices

✅ **Previous Meetings** - View history of all past meetings with details

✅ **Upcoming Meetings** - See all scheduled meetings at a glance

✅ **Real-time Updates** - Live participant count and meeting status updates

✅ **Toast Notifications** - User-friendly notifications for actions and events

---

## 🛠️ Tech Stack

### Frontend

- **Framework**: [Next.js 16.3.0](https://nextjs.org/) - React framework with App Router and Turbopack
- **React**: 18.3.1 - JavaScript library for building user interfaces
- **TypeScript**: 5.6.2 - Typed superset of JavaScript
- **Styling**: [Tailwind CSS 3.4.13](https://tailwindcss.com/) - Utility-first CSS framework
- **UI Components**: 
  - [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible component library
  - [Lucide React](https://lucide.dev/) - Beautiful & consistent icon toolkit
  - [shadcn/ui](https://ui.shadcn.com/) - Re-usable components built with Radix UI
- **Date Handling**: [date-fns 3.6.0](https://date-fns.org/) - Modern JavaScript date utility library
- **Date Picker**: [React Datepicker 6.4.0](https://reactdatepicker.com/) - Date picker component

### Backend & Services

- **Authentication**: [@clerk/nextjs 6.7.4](https://clerk.com/) - Complete user management and authentication
- **Video SDK**: [@stream-io/video-react-sdk 0.6.3](https://getstream.io/video/) - Real-time video calling infrastructure
- **Node SDK**: [@stream-io/node-sdk 0.7.63](https://getstream.io/video/docs/api/) - Server-side Stream API integration
- **Unique IDs**: [uuid 14.0.1](https://github.com/uuidjs/uuid) - Generate RFC-compliant UUIDs

### Development Tools

- **Linting**: ESLint 8.57.0 - Code quality and consistency
- **Formatting**: Prettier 3.3.3 - Opinionated code formatter
- **PostCSS**: 8.4.40 - CSS transformation tool
- **Autoprefixer**: 10.4.20 - Automatic vendor prefixing

---

## 🚀 Deployment

### Live Application

🌐 **Live URL**: [APP URL]

The application is deployed and ready to use. Click the link above to access the live version.

---

## 🔐 Test and Admin Users Credentials

### Regular User Credentials

For testing purposes, you can use the following test user accounts:

| Email | Password | Description |
|-------|----------|-------------|
| testuser1@example.com | TestPass123! | Standard user account |
| testuser2@example.com | TestPass123! | Standard user account |
| demouser@example.com | DemoPass456! | Demo user for testing |

### Admin User Credentials

For admin-level testing and management:

| Email | Password | Role | Permissions |
|-------|----------|------|-------------|
| admin@example.com | AdminPass789! | Admin | Full access to all features |
| moderator@example.com | ModPass456! | Moderator | Recording management, user monitoring |

### How to Set Up Admin Users in Clerk

To grant admin privileges to a user, you need to add custom metadata in the Clerk Dashboard:

1. **Navigate to Clerk Dashboard**
   - Go to [https://dashboard.clerk.com](https://dashboard.clerk.com)
   - Select your application

2. **Find the User**
   - Go to "Users" section
   - Search for the user you want to make an admin

3. **Add Metadata**
   - Click on the user's profile
   - Scroll to "Metadata" section
   - Click "Edit" on "Public metadata" or "Private metadata"
   - Add the following JSON:
     ```json
     {
       "role": "admin"
     }
     ```

4. **Save Changes**
   - Click "Save" to apply the metadata
   - The user will now have admin privileges

#### Metadata Options

- **Public Metadata**: Accessible on both frontend and backend (recommended for role-based access)
- **Private Metadata**: Only accessible on the backend (use for sensitive admin data)
- **Unsafe Metadata**: Modifiable by the user (not recommended for roles)

> **Security Tip**: Always validate the user's role on the server-side before granting admin access to sensitive operations.

> **Note**: These credentials are for testing purposes only. In production, use your own secure credentials and never share them publicly.

---

## 👤 How to Use App for Regular User

### Getting Started

1. **Sign Up / Sign In**
   - Navigate to the application URL
   - Click "Sign Up" if you're a new user or "Sign In" if you have an account
   - Choose your preferred authentication method:
     - Email and password
     - Google OAuth
     - GitHub OAuth
     - Apple OAuth

2. **Dashboard Overview**
   - After signing in, you'll land on the home dashboard
   - The dashboard shows four main options:
     - 🎥 **New Meeting** - Start an instant meeting
     - 📅 **Schedule Meeting** - Plan a meeting for later
     - 📺 **Join Meeting** - Enter a meeting using ID
     - 👤 **View Recordings** - Access your recorded meetings

### Joining a Meeting

#### Starting an Instant Meeting
1. Click "New Meeting" on the dashboard
2. Configure your audio and video settings
3. Click "Join Now" to start the meeting
4. Share the meeting link or ID with participants

#### Scheduling a Future Meeting
1. Click "Schedule Meeting"
2. Select date and time using the date picker
3. Add meeting description (optional)
4. Click "Schedule Meeting"
5. The meeting will appear in "Upcoming Meetings"

#### Joining with Meeting ID
1. Click "Join Meeting"
2. Enter the meeting ID provided by the host
3. Click "Join"
4. Configure your audio/video and join

### Managing Your Meetings

#### Personal Room
- Access your personal room from the sidebar
- Your personal room has a permanent link: `[BASE_URL]/meeting/personal-room-[USER_ID]`
- Share this link for recurring meetings with the same participants

#### Upcoming Meetings
- View all scheduled meetings
- Click on any meeting to join (when it's time)
- See meeting details: date, time, and description

#### Previous Meetings
- Review all past meetings
- See duration, participants, and date
- Access recordings if available

#### Recordings
- View all your recorded meetings
- Click "Play" to watch the recording
- Download recordings for offline viewing
- Delete recordings you no longer need (red delete button)

### During a Meeting

#### Video Controls
- 🎥 **Camera**: Toggle video on/off
- 🎤 **Microphone**: Mute/unmute audio
- 🔊 **Speaker**: Adjust or test speaker settings

#### Advanced Features
- 🖥️ **Screen Share**: Share your screen with participants
- 💬 **Chat**: Send messages to all participants
- 👥 **Participants**: View and manage participant list
- 🎬 **Record**: Start/stop meeting recording
- 🔴 **End Call**: Leave or end the meeting

#### Layout Options
- **Grid View**: See all participants equally
- **Speaker View**: Focus on the active speaker

---

## 👨‍💼 How to Use App for Admin User

### Admin Dashboard Access

1. **Login as Admin**
   - Use admin credentials to sign in
   - Admin users have additional permissions and features

2. **Admin Panel**
   - Access the admin dashboard from the sidebar
   - View system-wide statistics:
     - Total active meetings
     - Total users
     - Total recordings
     - System health status

### Managing Recordings

#### View All Recordings
- Access recordings from all users (admin privilege)
- Filter recordings by:
  - User
  - Date range
  - Meeting type
  - Duration

#### Recording Management
1. **Delete Recordings**
   - Navigate to the recordings page
   - Click the red "Delete" button on any recording
   - Confirm deletion
   - Recording is permanently removed from Stream Cloud

2. **Download Recordings**
   - Click on any recording to download
   - Recordings are stored in MP4 format
   - Quality: 720p (default)

3. **Storage Management**
   - Monitor storage usage
   - Set retention policies
   - Automatic cleanup of old recordings (configurable)

### User Management

#### View All Users
- Access user list from admin panel
- See user details:
  - Registration date
  - Total meetings hosted
  - Total meeting duration
  - Last active

#### User Actions
- **Suspend User**: Temporarily disable user access
- **Delete User**: Remove user account and associated data
- **View User Activity**: See detailed meeting history
- **Reset Password**: Help users recover access

#### Meeting Management
- **Monitor Active Meetings**: Real-time view of ongoing meetings
- **End Meetings**: Force-end meetings if needed (emergency situations)
- **View Meeting Analytics**: Access detailed meeting statistics
- **Generate Reports**: Export meeting data for analysis

#### Moderation Tools
- **Participant Management**: Remove disruptive participants
- **Content Filtering**: Monitor chat for inappropriate content
- **Recording Access Control**: Manage who can record meetings
- **Permission Management**: Set role-based permissions

---

## 📦 Installation

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher (comes with Node.js)
- **Git**: For cloning the repository

### Setup Steps

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd zoom_clone
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**
   - Copy `.env.example` to `.env`
     ```bash
     cp .env.example .env
     ```
   - Fill in the required environment variables (see [Environment Variables](#environment-variables) section)

4. **Configure Clerk Authentication**
   - Sign up at [clerk.com](https://clerk.com/)
   - Create a new application
   - Copy the publishable key and secret key to `.env`
   - Configure OAuth providers (Google, GitHub, Apple) in Clerk dashboard

5. **Configure Stream Video**
   - Sign up at [getstream.io](https://getstream.io/)
   - Create a new Video & Audio application
   - Copy the API key and secret key to `.env`

6. **Run the Development Server**
   ```bash
   npm run dev
   ```
   - Open [http://localhost:3000](http://localhost:3000) in your browser

7. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

---

## 🔑 Environment Variables

### Required Variables

Create a `.env` file in the root directory with the following variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Stream Video
NEXT_PUBLIC_STREAM_API_KEY=your_stream_api_key
STREAM_SECRET_KEY=your_stream_secret_key

# Application URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

#### Where to Get API Keys

1. **Clerk Keys**
   - Visit [https://dashboard.clerk.com](https://dashboard.clerk.com)
   - Create a new application or select existing one
   - Navigate to "API Keys" section
   - Copy "Publishable Key" and "Secret Key"

2. **Stream Video Keys**
   - Visit [https://getstream.io/dashboard](https://getstream.io/dashboard)
   - Create a new Video & Audio app
   - Go to app dashboard
   - Copy "Key" and "Secret" from the dashboard

> **Security Note**: Never commit the `.env` file to version control. The `.env.example` file is provided as a template.

---

## 📁 Project Structure

```
zoom_clone/
├── actions/                    # Server actions
│   └── stream.actions.ts      # Stream API operations (token provider, delete recording)
├── app/                       # Next.js App Router
│   ├── (auth)/               # Authentication routes
│   │   ├── sign-in/         # Sign-in page
│   │   └── sign-up/         # Sign-up page
│   ├── (root)/              # Protected routes
│   │   ├── (home)/          # Home dashboard and sub-pages
│   │   │   ├── page.tsx     # Main dashboard
│   │   │   ├── personal-room/ # Personal meeting room
│   │   │   ├── previous/    # Previous meetings
│   │   │   ├── recordings/  # Meeting recordings
│   │   │   └── upcoming/    # Upcoming meetings
│   │   └── meeting/         # Meeting room
│   │       └── [id]/        # Dynamic meeting by ID
│   ├── globals.css          # Global styles
│   └── layout.tsx           # Root layout
├── components/              # React components
│   ├── ui/                 # shadcn/ui components
│   ├── Alert.tsx           # Alert dialog component
│   ├── CallList.tsx        # Meeting list component
│   ├── EndCallButton.tsx   # End call button
│   ├── HomeCard.tsx        # Dashboard card component
│   ├── Loader.tsx          # Loading spinner
│   ├── MeetingCard.tsx     # Meeting card with delete support
│   ├── MeetingModal.tsx    # Meeting creation modal
│   ├── MeetingRoom.tsx     # Video call interface
│   ├── MeetingSetup.tsx    # Pre-meeting setup screen
│   ├── MeetingTypeList.tsx # Meeting type selection
│   ├── MobileNav.tsx       # Mobile navigation
│   ├── Navbar.tsx          # Top navigation bar
│   └── Sidebar.tsx         # Sidebar navigation
├── constants/              # Application constants
│   └── index.ts           # App-wide constants
├── hooks/                 # Custom React hooks
│   ├── useGetCallById.ts # Fetch call by ID
│   └── useGetCalls.ts    # Fetch user's calls
├── lib/                  # Utility functions
│   └── utils.ts         # Helper utilities
├── providers/           # React context providers
│   └── StreamClientProvider.tsx # Stream Video client setup
├── public/             # Static assets
│   ├── icons/         # SVG icons
│   └── images/        # Images
├── .env               # Environment variables (not in git)
├── .env.example       # Environment template
├── middleware.ts      # Next.js middleware (Clerk auth)
├── next.config.mjs    # Next.js configuration
├── package.json       # Dependencies
├── tailwind.config.ts # Tailwind CSS config
└── tsconfig.json      # TypeScript config
```

---

## 📜 Available Scripts

```bash
# Development
npm run dev          # Start development server with Turbopack

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 🔌 API Routes

### Server Actions

#### Token Provider
- **File**: `actions/stream.actions.ts`
- **Function**: `tokenProvider()`
- **Purpose**: Generate Stream user tokens for video calls
- **Authentication**: Required (Clerk)

#### Delete Recording
- **File**: `actions/stream.actions.ts`
- **Function**: `deleteRecording({ callId, callType, filename })`
- **Purpose**: Delete recordings from Stream Cloud
- **Parameters**:
  - `callId`: Unique call identifier
  - `callType`: Type of call (default, personal, etc.)
  - `filename`: Recording filename
- **Authentication**: Required (Clerk)
- **Returns**: Success/error status

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Follow TypeScript best practices
- Use ESLint and Prettier for code formatting
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation for new features

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Clerk](https://clerk.com/) - Authentication & User Management
- [Stream](https://getstream.io/) - Video & Audio Infrastructure
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS Framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled UI Components
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI Components

---

## 📞 Support

For support, email support@yoom.com or join our Slack channel.

---

## 🔄 Version History

- **v1.0.0** (2026-08-11)
  - Initial release
  - User authentication with Clerk
  - Video calling with Stream SDK
  - Meeting scheduling and management
  - Recording functionality with delete support
  - Responsive design
  - Personal meeting rooms

---

**Made with ❤️ by the YOOM Team**
