# Contributing to vidgen-core

## Development Setup

1. Fork and clone the repo
2. Follow the setup steps in README.md
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Make changes and test locally
5. Submit a pull request

## Code Style

- TypeScript for API routes and library code
- Python for worker processes
- Use Zod for request validation
- Use the structured logger (`lib/utils/logger.ts`)
- Handle errors with `AppError` classes (`lib/utils/errors.ts`)

## Database Changes

- Modify `lib/db/schema.ts` for schema changes
- Generate migration: `npm run db:generate`
- Apply migration: `npm run db:push`
- Update types in `lib/db/types.ts`

## Adding API Endpoints

1. Create route file in `app/api/`
2. Add validation schema in `lib/validators/`
3. Add query helpers in `lib/db/queries/`
4. Use `handleApiError` for error handling
