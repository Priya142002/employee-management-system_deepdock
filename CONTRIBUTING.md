# Contributing Guidelines

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/employee-management-system_deepdock.git`
3. Create a branch: `git checkout -b feature/your-feature`
4. Make your changes
5. Commit: `git commit -m "feat: add your feature"`
6. Push: `git push origin feature/your-feature`
7. Create a Pull Request

## Code Style

### Backend (Java)
- Use consistent indentation (4 spaces)
- Follow Java naming conventions
- Add JavaDoc comments for public methods
- Use meaningful variable names

### Frontend (JavaScript/React)
- Use ES6+ syntax
- Follow React best practices
- Add comments for complex logic
- Use meaningful component/function names

## Commit Messages

Format: `type: subject`

Types:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Tests
- `chore:` - Build, dependencies

Example:
```
feat: add employee filtering by department
fix: correct email validation logic
docs: update API documentation
```

## Pull Request Process

1. Update README.md with changes if needed
2. Ensure all tests pass
3. Provide clear description of changes
4. Link related issues
5. Request review from maintainers

## Testing

Before submitting PR:

```bash
# Backend
cd backend
mvn test

# Frontend
cd frontend
npm run lint
```

## Issues

- Use descriptive titles
- Provide detailed description
- Include steps to reproduce (for bugs)
- Add relevant labels and milestones

## Code Review

- Be respectful and constructive
- Focus on code, not people
- Suggest improvements
- Ask questions for clarification

---

See [README.md](README.md) for more information.
