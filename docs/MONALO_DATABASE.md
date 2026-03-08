# MonAlo Database Design

## Core Models

### User

Represents guardians, learners, and admins.

Fields: - id - name - email - role - createdAt

### Course

Represents learning content.

Fields: - id - title - description - slug

### Lesson

Belongs to a course.

Fields: - id - title - content - courseId

### Product

Commerce representation of courses or crafts.

Fields: - id - title - price - slug

### Order

Represents completed purchases.

Fields: - id - userId - productId - status - createdAt

### Entitlement

Grants access to purchased courses.

Fields: - id - userId - courseId - createdAt

### BlogPost

Platform content.

Fields: - id - title - slug - content - published

## Relationships

User → Orders\
User → Entitlements\
Course → Lessons\
Product → Orders

## Best Practices

-   use Prisma migrations
-   enforce unique slugs
-   index frequently queried fields
