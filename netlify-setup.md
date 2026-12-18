# Setting Up the Next.js Project on Netlify

1. **Create a new site on Netlify** and push this project to GitHub, or deploy it with the Netlify CLI.
2. **In the Netlify settings**:
   - Build Command: `pnpm build` or `npm run build`
   - Publish directory: `.next`
   - Node.js Version: 18 or 20 recommended
3. **Add the following settings to your next.config.mjs**:

```js
// next.config.mjs
const nextConfig = {
  output: 'standalone',
}
export default nextConfig
```

4. **Add a Netlify-specific config file:**

Create a `netlify.toml` file:

```toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

5. **Add the Netlify plugin:**

```sh
pnpm add -D @netlify/plugin-nextjs
```

6. Add **environment variables** in the Netlify dashboard if needed.

Your project is now ready to deploy to Netlify!
