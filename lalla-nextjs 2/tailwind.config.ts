import type { Config } from 'tailwindcss'
const config: Config = {
  content:["./app/**/*.{ts,tsx,js,jsx,mdx}"],
  theme:{ extend:{ colors:{ brand:"#9A2D3C", cream:"#FFF9D4", ink:"#2C2C2C"}, boxShadow:{soft:"0 10px 30px rgba(0,0,0,.10)"}}},
  plugins:[]
}
export default config
