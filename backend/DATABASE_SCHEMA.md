# Database Schema Design

## Overview

The Task Manager application uses MongoDB as its database with two main collections: Users and Tasks.

## Collections

### Users Collection

Stores user information including authentication details and roles.

#### Schema

```javascript
{
  _id: ObjectId,
  name: String,           // Required, max 50 characters
  email: String,          // Required, unique, valid email format
  password: String,       // Required, min 6 characters (hashed)
  role: String,           // Enum: 'user' or 'admin', default: 'user'
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

#### Indexes

- `_id`: Primary key (automatically created)
- `email`: Unique index to prevent duplicate registrations
- `createdAt`: Index for sorting by creation date

### Tasks Collection

Stores task information created by users.

#### Schema

```javascript
{
  _id: ObjectId,
  title: String,          // Required, max 100 characters
  description: String,    // Required, max 1000 characters
  completed: Boolean,     // Default: false
  createdBy: ObjectId,    // Reference to User _id (Required)
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

#### Indexes

- `_id`: Primary key (automatically created)
- `createdBy`: Index to efficiently query tasks by user
- `createdAt`: Index for sorting by creation date

## Relationships

- **User to Tasks**: One-to-Many relationship
  - Each user can create multiple tasks
  - Each task is associated with exactly one user (creator)
  - Referenced by `createdBy` field in Task collection

## Security Considerations

- Passwords are hashed using bcrypt before storage
- User emails are validated and must be unique
- Role-based access control limits user permissions
- Task ownership is enforced to prevent unauthorized access

## Scalability Features

- Indexes on frequently queried fields for performance
- Normalized data structure to reduce duplication
- Efficient querying through proper indexing
- Flexible schema design to accommodate future enhancements

## Sample Documents

### User Document

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "$2b$10$abcdefghijklmnopqrstuvwxynzABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "role": "user",
  "createdAt": ISODate("2023-01-01T00:00:00Z"),
  "updatedAt": ISODate("2023-01-01T00:00:00Z")
}
```

### Task Document

```javascript
{
  "_id": ObjectId("507f191e810c19729de860ea"),
  "title": "Complete project proposal",
  "description": "Finish writing the project proposal document and submit for review",
  "completed": false,
  "createdBy": ObjectId("507f1f77bcf86cd799439011"),
  "createdAt": ISODate("2023-01-01T10:00:00Z"),
  "updatedAt": ISODate("2023-01-01T10:00:00Z")
}
```

## Migration Strategy

For future updates to the schema:
1. Always add new fields as optional initially
2. Update application code to handle both old and new schemas
3. Gradually migrate existing documents
4. Make fields required only after full migration

## Backup and Recovery

Regular backups should be implemented:
- Daily snapshots of the database
- Incremental backups for point-in-time recovery
- Automated backup validation procedures