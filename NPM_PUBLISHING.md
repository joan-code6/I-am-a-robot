# NPM Publishing Guide

## Pre-Publish Checklist

Before publishing to npm, ensure you've completed these steps:

### 1. **Update package.json**
   - [ ] Update the `version` field if needed
   - [ ] Update `repository.url` with your GitHub repo URL
   - [ ] Update `bugs.url` with your GitHub issues URL
   - [ ] Update `homepage` with your GitHub repo URL
   - [ ] Add your name/email in the `author` field

### 2. **Build the Package**
   ```bash
   npm install
   npm run build
   ```
   This will:
   - Install dependencies
   - Compile TypeScript to JavaScript
   - Generate type definitions (.d.ts files)

### 3. **Test Locally (Optional)**
   ```bash
   npm link
   # Then in another project:
   npm link i-am-a-robot
   ```

### 4. **Create npm Account**
   - Go to https://www.npmjs.com/
   - Create an account
   - Note: You may want to create a scoped package like `@yourusername/i-am-a-robot` to avoid name conflicts

### 5. **Login to npm**
   ```bash
   npm login
   # Enter your username, password, and email
   ```

### 6. **Publish**
   ```bash
   npm publish
   ```
   Or for a scoped package:
   ```bash
   npm publish --access public
   ```

## After Publishing

1. **Tag the Release**
   ```bash
   git tag -a v1.0.0 -m "Initial release"
   git push origin v1.0.0
   ```

2. **Share Your Package**
   - Share the npm link: `https://www.npmjs.com/package/i-am-a-robot`
   - Add badges to your README
   - Create GitHub releases

## Important Notes

- **Scoped vs Unscoped**: If `i-am-a-robot` is already taken on npm, consider publishing as `@yourorg/i-am-a-robot`
- **Version Numbers**: Follow semver (1.0.0, 1.1.0, 2.0.0, etc.)
- **dist/ folder**: Is in .gitignore but must be in npm. This is handled by the `files` field in package.json
- **Dependencies**: The component uses only React as a peer dependency - users must have React installed

## Updating After Initial Publish

```bash
# Make changes, commit to git
git add .
git commit -m "Bug fixes"

# Bump version
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0

# Build and publish
npm run build
npm publish
```

## Keywords to Help Discovery

The component is tagged with these keywords for npm search:
- captcha
- robot-verification
- react
- component
- i-am-a-robot
- iaar

Consider adding more relevant keywords in package.json if needed.
