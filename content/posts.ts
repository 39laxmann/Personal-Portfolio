import type { BlogPost } from "@/lib/posts";

export const posts: BlogPost[] = [
  {
    title: "Understanding Methods in Go",
    slug: "understanding-methods-in-go",
    excerpt:
      "My notes on learning methods in Go, using a small example of saving a user to a database.",
    content: `## What is a method?

A method in Go is a function associated with a type. In backend applications, methods often group operations with the dependencies they need, such as a database connection.

Let's look at a small example: a service that creates users.

## A practical example

\`\`\`go
package users

import (
    "context"
    "database/sql"
)

type UserService struct {
    DB *sql.DB
}

func (s *UserService) CreateUser(ctx context.Context, name string) error {
    _, err := s.DB.ExecContext(
        ctx,
        "INSERT INTO users (name) VALUES ($1)",
        name,
    )
    return err
}
\`\`\`

This example assumes an existing PostgreSQL database with a \`users\` table containing a \`name\` column.

The \`UserService\` struct holds a database connection. Its \`CreateUser\` method uses that connection to insert a user.

## Understanding the receiver

The part that makes this a method is its **receiver**:

\`\`\`go
(s *UserService)
\`\`\`

Here:

- \`s\` is the name used to access the service inside the method.
- \`*UserService\` means the receiver is a pointer to a \`UserService\`.
- \`s.DB\` accesses the database connection stored in the service.

A pointer receiver does not mean the method must modify the struct. Here, it simply accesses the existing service's database connection.

## Calling the method

With an initialized database connection named \`db\` and a context named \`ctx\`, we can write:

\`\`\`go
service := UserService{DB: db}

if err := service.CreateUser(ctx, "Laxman"); err != nil {
    log.Printf("could not create user: %v", err)
}
\`\`\`

This snippet uses the standard \`log\` package for error logging.

The call reads naturally: ask the service to create a user.

## What happens inside?

\`ExecContext\` executes the SQL statement. The context allows the caller to set a timeout or cancel the operation.

The PostgreSQL placeholder \`$1\` represents the supplied name. Passing it separately keeps user input out of the SQL statement itself.

Finally, the method returns any database error so the caller can handle it.

## Why methods are useful

This example shows a common pattern: **a struct holds dependencies, and its methods define operations that use them.**

As the application grows, related methods such as \`GetUser\` and \`DeleteUser\` can belong to the same service, keeping user-related database operations together.`,
    publishedAt: "2026-10-25",
    tags: ["Go", "Backend", "Learning"],
    coverImage: null,
    draft: false,
    featured: false,
  },
];
